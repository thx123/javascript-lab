// Every topic, lesson and exercise on https://javascript.info/tutorial/map, in its order.
// Each slug is the address of a page: https://javascript.info/<slug>
export const lessonsByTopic = [
  {
    slug: "getting-started",
    title: "An introduction",
    lessons: [
      { slug: "intro", title: "An Introduction to JavaScript", exercises: [] },
      { slug: "manuals-specifications", title: "Manuals and specifications", exercises: [] },
      { slug: "code-editors", title: "Code editors", exercises: [] },
      { slug: "devtools", title: "Developer console", exercises: [] },
    ],
  },
  {
    slug: "first-steps",
    title: "JavaScript Fundamentals",
    lessons: [
      {
        slug: "hello-world",
        title: "Hello, world!",
        exercises: [
          { slug: "task/hello-alert", title: "Show an alert" },
          { slug: "task/hello-alert-ext", title: "Show an alert with an external script" },
        ],
      },
      { slug: "structure", title: "Code structure", exercises: [] },
      { slug: "strict-mode", title: 'The modern mode, "use strict"', exercises: [] },
      {
        slug: "variables",
        title: "Variables",
        exercises: [
          { slug: "task/hello-variables", title: "Working with variables" },
          { slug: "task/declare-variables", title: "Giving the right name" },
          { slug: "task/uppercast-constant", title: "Uppercase const?" },
        ],
      },
      {
        slug: "types",
        title: "Data types",
        exercises: [{ slug: "task/string-quotes", title: "String quotes" }],
      },
      {
        slug: "alert-prompt-confirm",
        title: "Interaction: alert, prompt, confirm",
        exercises: [{ slug: "task/simple-page", title: "A simple page" }],
      },
      { slug: "type-conversions", title: "Type Conversions", exercises: [] },
      {
        slug: "operators",
        title: "Basic operators, maths",
        exercises: [
          { slug: "task/increment-order", title: "The postfix and prefix forms" },
          { slug: "task/assignment-result", title: "Assignment result" },
          { slug: "task/primitive-conversions-questions", title: "Type conversions" },
          { slug: "task/fix-prompt", title: "Fix the addition" },
        ],
      },
      {
        slug: "comparison",
        title: "Comparisons",
        exercises: [{ slug: "task/comparison-questions", title: "Comparisons" }],
      },
      {
        slug: "ifelse",
        title: "Conditional branching: if, '?'",
        exercises: [
          { slug: "task/if-zero-string", title: "if (a string with zero)" },
          { slug: "task/check-standard", title: "The name of JavaScript" },
          { slug: "task/sign", title: "Show the sign" },
          { slug: "task/rewrite-if-question", title: "Rewrite 'if' into '?'" },
          { slug: "task/rewrite-if-else-question", title: "Rewrite 'if..else' into '?'" },
        ],
      },
      {
        slug: "logical-operators",
        title: "Logical operators",
        exercises: [
          { slug: "task/alert-null-2-undefined", title: "What's the result of OR?" },
          { slug: "task/alert-or", title: "What's the result of OR'ed alerts?" },
          { slug: "task/alert-1-null-2", title: "What is the result of AND?" },
          { slug: "task/alert-and", title: "What is the result of AND'ed alerts?" },
          { slug: "task/alert-and-or", title: "The result of OR AND OR" },
          { slug: "task/check-if-in-range", title: "Check the range between" },
          { slug: "task/check-if-out-range", title: "Check the range outside" },
          { slug: "task/if-question", title: 'A question about "if"' },
          { slug: "task/check-login", title: "Check the login" },
        ],
      },
      {
        slug: "nullish-coalescing-operator",
        title: "Nullish coalescing operator '??'",
        exercises: [],
      },
      {
        slug: "while-for",
        title: "Loops: while and for",
        exercises: [
          { slug: "task/loop-last-value", title: "Last loop value" },
          { slug: "task/which-value-while", title: "Which values does the while loop show?" },
          { slug: "task/which-value-for", title: 'Which values get shown by the "for" loop?' },
          { slug: "task/for-even", title: "Output even numbers in the loop" },
          { slug: "task/replace-for-while", title: 'Replace "for" with "while"' },
          { slug: "task/repeat-until-correct", title: "Repeat until the input is correct" },
          { slug: "task/list-primes", title: "Output prime numbers" },
        ],
      },
      {
        slug: "switch",
        title: 'The "switch" statement',
        exercises: [
          { slug: "task/rewrite-switch-if-else", title: 'Rewrite the "switch" into an "if"' },
          { slug: "task/rewrite-if-switch", title: 'Rewrite "if" into "switch"' },
        ],
      },
      {
        slug: "function-basics",
        title: "Functions",
        exercises: [
          { slug: "task/if-else-required", title: 'Is "else" required?' },
          {
            slug: "task/rewrite-function-question-or",
            title: "Rewrite the function using '?' or '||'",
          },
          { slug: "task/min", title: "Function min(a, b)" },
          { slug: "task/pow", title: "Function pow(x,n)" },
        ],
      },
      { slug: "function-expressions", title: "Function expressions", exercises: [] },
      {
        slug: "arrow-functions-basics",
        title: "Arrow functions, the basics",
        exercises: [{ slug: "task/rewrite-arrow", title: "Rewrite with arrow functions" }],
      },
      { slug: "javascript-specials", title: "JavaScript specials", exercises: [] },
    ],
  },
  {
    slug: "code-quality",
    title: "Code quality",
    lessons: [
      { slug: "debugging-chrome", title: "Debugging in the browser", exercises: [] },
      {
        slug: "coding-style",
        title: "Coding Style",
        exercises: [{ slug: "task/style-errors", title: "Bad style" }],
      },
      { slug: "comments", title: "Comments", exercises: [] },
      { slug: "ninja-code", title: "Ninja code", exercises: [] },
      {
        slug: "testing-mocha",
        title: "Automated testing with Mocha",
        exercises: [{ slug: "task/pow-test-wrong", title: "What's wrong in the test?" }],
      },
      { slug: "polyfills", title: "Polyfills and transpilers", exercises: [] },
    ],
  },
  {
    slug: "object-basics",
    title: "Objects: the basics",
    lessons: [
      {
        slug: "object",
        title: "Objects",
        exercises: [
          { slug: "task/hello-object", title: "Hello, object" },
          { slug: "task/is-empty", title: "Check for emptiness" },
          { slug: "task/sum-object", title: "Sum object properties" },
          { slug: "task/multiply-numeric", title: "Multiply numeric property values by 2" },
        ],
      },
      { slug: "object-copy", title: "Object references and copying", exercises: [] },
      { slug: "garbage-collection", title: "Garbage collection", exercises: [] },
      {
        slug: "object-methods",
        title: 'Object methods, "this"',
        exercises: [
          { slug: "task/object-property-this", title: 'Using "this" in object literal' },
          { slug: "task/calculator", title: "Create a calculator" },
          { slug: "task/chain-calls", title: "Chaining" },
        ],
      },
      {
        slug: "constructor-new",
        title: 'Constructor, operator "new"',
        exercises: [
          { slug: "task/two-functions-one-object", title: "Two functions – one object" },
          { slug: "task/calculator-constructor", title: "Create new Calculator" },
          { slug: "task/accumulator", title: "Create new Accumulator" },
        ],
      },
      { slug: "optional-chaining", title: "Optional chaining '?.'", exercises: [] },
      { slug: "symbol", title: "Symbol type", exercises: [] },
      { slug: "object-toprimitive", title: "Object to primitive conversion", exercises: [] },
    ],
  },
  {
    slug: "data-types",
    title: "Data types",
    lessons: [
      {
        slug: "primitives-methods",
        title: "Methods of primitives",
        exercises: [{ slug: "task/string-new-property", title: "Can I add a string property?" }],
      },
      {
        slug: "number",
        title: "Numbers",
        exercises: [
          { slug: "task/sum-interface", title: "Sum numbers from the visitor" },
          { slug: "task/why-rounded-down", title: "Why 6.35.toFixed(1) == 6.3?" },
          { slug: "task/repeat-until-number", title: "Repeat until the input is a number" },
          { slug: "task/endless-loop-error", title: "An occasional infinite loop" },
          { slug: "task/random-min-max", title: "A random number from min to max" },
          { slug: "task/random-int-min-max", title: "A random integer from min to max" },
        ],
      },
      {
        slug: "string",
        title: "Strings",
        exercises: [
          { slug: "task/ucfirst", title: "Uppercase the first character" },
          { slug: "task/check-spam", title: "Check for spam" },
          { slug: "task/truncate", title: "Truncate the text" },
          { slug: "task/extract-currency", title: "Extract the money" },
        ],
      },
      {
        slug: "array",
        title: "Arrays",
        exercises: [
          { slug: "task/item-value", title: "Is array copied?" },
          { slug: "task/create-array", title: "Array operations." },
          { slug: "task/call-array-this", title: "Calling in an array context" },
          { slug: "task/array-input-sum", title: "Sum input numbers" },
          { slug: "task/maximal-subarray", title: "A maximal subarray" },
        ],
      },
      {
        slug: "array-methods",
        title: "Array methods",
        exercises: [
          { slug: "task/camelcase", title: "Translate border-left-width to borderLeftWidth" },
          { slug: "task/filter-range", title: "Filter range" },
          { slug: "task/filter-range-in-place", title: 'Filter range "in place"' },
          { slug: "task/sort-back", title: "Sort in decreasing order" },
          { slug: "task/copy-sort-array", title: "Copy and sort array" },
          { slug: "task/calculator-extendable", title: "Create an extendable calculator" },
          { slug: "task/array-get-names", title: "Map to names" },
          { slug: "task/map-objects", title: "Map to objects" },
          { slug: "task/sort-objects", title: "Sort users by age" },
          { slug: "task/shuffle", title: "Shuffle an array" },
          { slug: "task/average-age", title: "Get average age" },
          { slug: "task/array-unique", title: "Filter unique array members" },
          { slug: "task/reduce-object", title: "Create keyed object from array" },
        ],
      },
      { slug: "iterable", title: "Iterables", exercises: [] },
      {
        slug: "map-set",
        title: "Map and Set",
        exercises: [
          { slug: "task/array-unique-map", title: "Filter unique array members" },
          { slug: "task/filter-anagrams", title: "Filter anagrams" },
          { slug: "task/iterable-keys", title: "Iterable keys" },
        ],
      },
      {
        slug: "weakmap-weakset",
        title: "WeakMap and WeakSet",
        exercises: [
          { slug: "task/recipients-read", title: 'Store "unread" flags' },
          { slug: "task/recipients-when-read", title: "Store read dates" },
        ],
      },
      {
        slug: "keys-values-entries",
        title: "Object.keys, values, entries",
        exercises: [
          { slug: "task/sum-salaries", title: "Sum the properties" },
          { slug: "task/count-properties", title: "Count properties" },
        ],
      },
      {
        slug: "destructuring-assignment",
        title: "Destructuring assignment",
        exercises: [
          { slug: "task/destruct-user", title: "Destructuring assignment" },
          { slug: "task/max-salary", title: "The maximal salary" },
        ],
      },
      {
        slug: "date",
        title: "Date and time",
        exercises: [
          { slug: "task/new-date", title: "Create a date" },
          { slug: "task/get-week-day", title: "Show a weekday" },
          { slug: "task/weekday", title: "European weekday" },
          { slug: "task/get-date-ago", title: "Which day of month was many days ago?" },
          { slug: "task/last-day-of-month", title: "Last day of month?" },
          { slug: "task/get-seconds-today", title: "How many seconds have passed today?" },
          { slug: "task/get-seconds-to-tomorrow", title: "How many seconds till tomorrow?" },
          { slug: "task/format-date-relative", title: "Format the relative date" },
        ],
      },
      {
        slug: "json",
        title: "JSON methods, toJSON",
        exercises: [
          { slug: "task/serialize-object", title: "Turn the object into JSON and back" },
          { slug: "task/serialize-event-circular", title: "Exclude backreferences" },
        ],
      },
    ],
  },
  {
    slug: "advanced-functions",
    title: "Advanced working with functions",
    lessons: [
      {
        slug: "recursion",
        title: "Recursion and stack",
        exercises: [
          { slug: "task/sum-to", title: "Sum all numbers till the given one" },
          { slug: "task/factorial", title: "Calculate factorial" },
          { slug: "task/fibonacci-numbers", title: "Fibonacci numbers" },
          { slug: "task/output-single-linked-list", title: "Output a single-linked list" },
          {
            slug: "task/output-single-linked-list-reverse",
            title: "Output a single-linked list in the reverse order",
          },
        ],
      },
      { slug: "rest-parameters-spread", title: "Rest parameters and spread syntax", exercises: [] },
      {
        slug: "closure",
        title: "Variable scope, closure",
        exercises: [
          { slug: "task/closure-latest-changes", title: "Does a function pickup latest changes?" },
          { slug: "task/closure-variable-access", title: "Which variables are available?" },
          { slug: "task/counter-independent", title: "Are counters independent?" },
          { slug: "task/counter-object-independent", title: "Counter object" },
          { slug: "task/function-in-if", title: "Function in if" },
          { slug: "task/closure-sum", title: "Sum with closures" },
          { slug: "task/let-scope", title: "Is variable visible?" },
          { slug: "task/filter-through-function", title: "Filter through function" },
          { slug: "task/sort-by-field", title: "Sort by field" },
          { slug: "task/make-army", title: "Army of functions" },
        ],
      },
      { slug: "var", title: 'The old "var"', exercises: [] },
      { slug: "global-object", title: "Global object", exercises: [] },
      {
        slug: "function-object",
        title: "Function object, NFE",
        exercises: [
          { slug: "task/counter-inc-dec", title: "Set and decrease for counter" },
          { slug: "task/sum-many-brackets", title: "Sum with an arbitrary amount of brackets" },
        ],
      },
      { slug: "new-function", title: 'The "new Function" syntax', exercises: [] },
      {
        slug: "settimeout-setinterval",
        title: "Scheduling: setTimeout and setInterval",
        exercises: [
          { slug: "task/output-numbers-100ms", title: "Output every second" },
          { slug: "task/settimeout-result", title: "What will setTimeout show?" },
        ],
      },
      {
        slug: "call-apply-decorators",
        title: "Decorators and forwarding, call/apply",
        exercises: [
          { slug: "task/spy-decorator", title: "Spy decorator" },
          { slug: "task/delay", title: "Delaying decorator" },
          { slug: "task/debounce", title: "Debounce decorator" },
          { slug: "task/throttle", title: "Throttle decorator" },
        ],
      },
      {
        slug: "bind",
        title: "Function binding",
        exercises: [
          { slug: "task/write-to-object-after-bind", title: "Bound function as a method" },
          { slug: "task/second-bind", title: "Second bind" },
          { slug: "task/function-property-after-bind", title: "Function property after bind" },
          { slug: "task/question-use-bind", title: 'Fix a function that loses "this"' },
          { slug: "task/ask-partial", title: "Partial application for login" },
        ],
      },
      { slug: "arrow-functions", title: "Arrow functions revisited", exercises: [] },
    ],
  },
  {
    slug: "object-properties",
    title: "Object properties configuration",
    lessons: [
      { slug: "property-descriptors", title: "Property flags and descriptors", exercises: [] },
      { slug: "property-accessors", title: "Property getters and setters", exercises: [] },
    ],
  },
  {
    slug: "prototypes",
    title: "Prototypes, inheritance",
    lessons: [
      {
        slug: "prototype-inheritance",
        title: "Prototypal inheritance",
        exercises: [
          { slug: "task/property-after-delete", title: "Working with prototype" },
          { slug: "task/search-algorithm", title: "Searching algorithm" },
          { slug: "task/proto-and-this", title: "Where does it write?" },
          { slug: "task/hamster-proto", title: "Why are both hamsters full?" },
        ],
      },
      {
        slug: "function-prototype",
        title: "F.prototype",
        exercises: [
          { slug: "task/changing-prototype", title: 'Changing "prototype"' },
          {
            slug: "task/new-object-same-constructor",
            title: "Create an object with the same constructor",
          },
        ],
      },
      {
        slug: "native-prototypes",
        title: "Native prototypes",
        exercises: [
          { slug: "task/defer-to-prototype", title: 'Add method "f.defer(ms)" to functions' },
          {
            slug: "task/defer-to-prototype-extended",
            title: 'Add the decorating "defer()" to functions',
          },
        ],
      },
      {
        slug: "prototype-methods",
        title: "Prototype methods, objects without __proto__",
        exercises: [
          { slug: "task/dictionary-tostring", title: "Add toString to the dictionary" },
          { slug: "task/compare-calls", title: "The difference between calls" },
        ],
      },
    ],
  },
  {
    slug: "classes",
    title: "Classes",
    lessons: [
      {
        slug: "class",
        title: "Class basic syntax",
        exercises: [{ slug: "task/rewrite-to-class", title: "Rewrite to class" }],
      },
      {
        slug: "class-inheritance",
        title: "Class inheritance",
        exercises: [
          { slug: "task/class-constructor-error", title: "Error creating an instance" },
          { slug: "task/clock-class-extended", title: "Extended clock" },
        ],
      },
      {
        slug: "static-properties-methods",
        title: "Static properties and methods",
        exercises: [{ slug: "task/class-extend-object", title: "Class extends Object?" }],
      },
      {
        slug: "private-protected-properties-methods",
        title: "Private and protected properties and methods",
        exercises: [],
      },
      { slug: "extend-natives", title: "Extending built-in classes", exercises: [] },
      {
        slug: "instanceof",
        title: 'Class checking: "instanceof"',
        exercises: [{ slug: "task/strange-instanceof", title: "Strange instanceof" }],
      },
      { slug: "mixins", title: "Mixins", exercises: [] },
    ],
  },
  {
    slug: "error-handling",
    title: "Error handling",
    lessons: [
      {
        slug: "try-catch",
        title: 'Error handling, "try...catch"',
        exercises: [{ slug: "task/finally-or-code-after", title: "Finally or just the code?" }],
      },
      {
        slug: "custom-errors",
        title: "Custom errors, extending Error",
        exercises: [{ slug: "task/format-error", title: "Inherit from SyntaxError" }],
      },
    ],
  },
  {
    slug: "async",
    title: "Promises, async/await",
    lessons: [
      { slug: "callbacks", title: "Introduction: callbacks", exercises: [] },
      {
        slug: "promise-basics",
        title: "Promise",
        exercises: [
          { slug: "task/re-resolve", title: "Re-resolve a promise?" },
          { slug: "task/delay-promise", title: "Delay with a promise" },
          { slug: "task/animate-circle-promise", title: "Animated circle with promise" },
        ],
      },
      {
        slug: "promise-chaining",
        title: "Promises chaining",
        exercises: [{ slug: "task/then-vs-catch", title: "Promise: then versus catch" }],
      },
      {
        slug: "promise-error-handling",
        title: "Error handling with promises",
        exercises: [{ slug: "task/error-async", title: "Error in setTimeout" }],
      },
      { slug: "promise-api", title: "Promise API", exercises: [] },
      { slug: "promisify", title: "Promisification", exercises: [] },
      { slug: "microtask-queue", title: "Microtasks", exercises: [] },
      {
        slug: "async-await",
        title: "Async/await",
        exercises: [
          { slug: "task/rewrite-async", title: "Rewrite using async/await" },
          { slug: "task/rewrite-async-2", title: 'Rewrite "rethrow" with async/await' },
          { slug: "task/async-from-regular", title: "Call async from non-async" },
          { slug: "task/promise-all-failure", title: "Dangerous Promise.all" },
        ],
      },
    ],
  },
  {
    slug: "generators-iterators",
    title: "Generators, advanced iteration",
    lessons: [
      {
        slug: "generators",
        title: "Generators",
        exercises: [{ slug: "task/pseudo-random-generator", title: "Pseudo-random generator" }],
      },
      {
        slug: "async-iterators-generators",
        title: "Async iteration and generators",
        exercises: [],
      },
    ],
  },
  {
    slug: "modules",
    title: "Modules",
    lessons: [
      { slug: "modules-intro", title: "Modules, introduction", exercises: [] },
      { slug: "import-export", title: "Export and Import", exercises: [] },
      { slug: "modules-dynamic-imports", title: "Dynamic imports", exercises: [] },
    ],
  },
  {
    slug: "js-misc",
    title: "Miscellaneous",
    lessons: [
      {
        slug: "proxy",
        title: "Proxy and Reflect",
        exercises: [
          { slug: "task/error-nonexisting", title: "Error on reading non-existent property" },
          { slug: "task/array-negative", title: "Accessing array[-1]" },
          { slug: "task/observable", title: "Observable" },
        ],
      },
      {
        slug: "eval",
        title: "Eval: run a code string",
        exercises: [{ slug: "task/eval-calculator", title: "Eval-calculator" }],
      },
      { slug: "currying-partials", title: "Currying", exercises: [] },
      {
        slug: "reference-type",
        title: "Reference Type",
        exercises: [
          { slug: "task/check-syntax", title: "Syntax check" },
          { slug: "task/why-this", title: 'Explain the value of "this"' },
        ],
      },
      { slug: "bigint", title: "BigInt", exercises: [] },
      { slug: "unicode", title: "Unicode, String internals", exercises: [] },
      {
        slug: "weakref-finalizationregistry",
        title: "WeakRef and FinalizationRegistry",
        exercises: [],
      },
    ],
  },
  {
    slug: "document",
    title: "Document",
    lessons: [
      { slug: "browser-environment", title: "Browser environment, specs", exercises: [] },
      { slug: "dom-nodes", title: "DOM tree", exercises: [] },
      {
        slug: "dom-navigation",
        title: "Walking the DOM",
        exercises: [
          { slug: "task/dom-children", title: "DOM children" },
          { slug: "task/navigation-links-which-null", title: "The sibling question" },
          { slug: "task/select-diagonal-cells", title: "Select all diagonal cells" },
        ],
      },
      {
        slug: "searching-elements-dom",
        title: "Searching: getElement*, querySelector*",
        exercises: [{ slug: "task/find-elements", title: "Search for elements" }],
      },
      {
        slug: "basic-dom-node-properties",
        title: "Node properties: type, tag and contents",
        exercises: [
          { slug: "task/tree-info", title: "Count descendants" },
          { slug: "task/lastchild-nodetype-inline", title: "What's in the nodeType?" },
          { slug: "task/tag-in-comment", title: "Tag in comment" },
          {
            slug: "task/where-document-in-hierarchy",
            title: 'Where\'s the "document" in the hierarchy?',
          },
        ],
      },
      {
        slug: "dom-attributes-and-properties",
        title: "Attributes and properties",
        exercises: [
          { slug: "task/get-user-attribute", title: "Get the attribute" },
          { slug: "task/yellow-links", title: "Make external links orange" },
        ],
      },
      {
        slug: "modifying-document",
        title: "Modifying the document",
        exercises: [
          {
            slug: "task/createtextnode-vs-innerhtml",
            title: "createTextNode vs innerHTML vs textContent",
          },
          { slug: "task/clear-elem", title: "Clear the element" },
          { slug: "task/why-aaa", title: 'Why does "aaa" remain?' },
          { slug: "task/create-list", title: "Create a list" },
          { slug: "task/create-object-tree", title: "Create a tree from the object" },
          { slug: "task/tree-count", title: "Show descendants in a tree" },
          { slug: "task/calendar-table", title: "Create a calendar" },
          { slug: "task/clock-setinterval", title: "Colored clock with setInterval" },
          { slug: "task/append-to-list", title: "Insert the HTML in the list" },
          { slug: "task/sort-table", title: "Sort the table" },
        ],
      },
      {
        slug: "styles-and-classes",
        title: "Styles and classes",
        exercises: [{ slug: "task/create-notification", title: "Create a notification" }],
      },
      {
        slug: "size-and-scroll",
        title: "Element size and scrolling",
        exercises: [
          { slug: "task/get-scroll-height-bottom", title: "What's the scroll from the bottom?" },
          { slug: "task/scrollbar-width", title: "What is the scrollbar width?" },
          { slug: "task/put-ball-in-center", title: "Place the ball in the field center" },
          {
            slug: "task/width-vs-clientwidth",
            title: "The difference: CSS width versus clientWidth",
          },
        ],
      },
      { slug: "size-and-scroll-window", title: "Window sizes and scrolling", exercises: [] },
      {
        slug: "coordinates",
        title: "Coordinates",
        exercises: [
          { slug: "task/find-point-coordinates", title: "Find window coordinates of the field" },
          { slug: "task/position-at", title: "Show a note near the element" },
          { slug: "task/position-at-absolute", title: "Show a note near the element (absolute)" },
          { slug: "task/position-inside-absolute", title: "Position the note inside (absolute)" },
        ],
      },
    ],
  },
  {
    slug: "events",
    title: "Introduction to Events",
    lessons: [
      {
        slug: "introduction-browser-events",
        title: "Introduction to browser events",
        exercises: [
          { slug: "task/hide-other", title: "Hide on click" },
          { slug: "task/hide-self-onclick", title: "Hide self" },
          { slug: "task/which-handlers-run", title: "Which handlers run?" },
          { slug: "task/move-ball-field", title: "Move the ball across the field" },
          { slug: "task/sliding-menu", title: "Create a sliding menu" },
          { slug: "task/hide-message", title: "Add a closing button" },
          { slug: "task/carousel", title: "Carousel" },
        ],
      },
      { slug: "bubbling-and-capturing", title: "Bubbling and capturing", exercises: [] },
      {
        slug: "event-delegation",
        title: "Event delegation",
        exercises: [
          { slug: "task/hide-message-delegate", title: "Hide messages with delegation" },
          { slug: "task/sliding-tree", title: "Tree menu" },
          { slug: "task/sortable-table", title: "Sortable table" },
          { slug: "task/behavior-tooltip", title: "Tooltip behavior" },
        ],
      },
      {
        slug: "default-browser-action",
        title: "Browser default actions",
        exercises: [
          { slug: "task/why-return-false-fails", title: 'Why "return false" doesn\'t work?' },
          { slug: "task/catch-link-navigation", title: "Catch links in the element" },
          { slug: "task/image-gallery", title: "Image gallery" },
        ],
      },
      { slug: "dispatch-events", title: "Dispatching custom events", exercises: [] },
    ],
  },
  {
    slug: "event-details",
    title: "UI Events",
    lessons: [
      {
        slug: "mouse-events-basics",
        title: "Mouse events",
        exercises: [{ slug: "task/selectable-list", title: "Selectable list" }],
      },
      {
        slug: "mousemove-mouseover-mouseout-mouseenter-mouseleave",
        title: "Moving the mouse: mouseover/out, mouseenter/leave",
        exercises: [
          { slug: "task/behavior-nested-tooltip", title: "Improved tooltip behavior" },
          { slug: "task/hoverintent", title: '"Smart" tooltip' },
        ],
      },
      {
        slug: "mouse-drag-and-drop",
        title: "Drag'n'Drop with mouse events",
        exercises: [
          { slug: "task/slider", title: "Slider" },
          { slug: "task/drag-heroes", title: "Drag superheroes around the field" },
        ],
      },
      { slug: "pointer-events", title: "Pointer events", exercises: [] },
      {
        slug: "keyboard-events",
        title: "Keyboard: keydown and keyup",
        exercises: [{ slug: "task/check-sync-keydown", title: "Extended hotkeys" }],
      },
      {
        slug: "onscroll",
        title: "Scrolling",
        exercises: [
          { slug: "task/endless-page", title: "Endless page" },
          { slug: "task/updown-button", title: "Up/down button" },
          { slug: "task/load-visible-img", title: "Load visible images" },
        ],
      },
    ],
  },
  {
    slug: "forms-controls",
    title: "Forms, controls",
    lessons: [
      {
        slug: "form-elements",
        title: "Form properties and methods",
        exercises: [{ slug: "task/add-select-option", title: "Add an option to select" }],
      },
      {
        slug: "focus-blur",
        title: "Focusing: focus/blur",
        exercises: [
          { slug: "task/editable-div", title: "Editable div" },
          { slug: "task/edit-td-click", title: "Edit TD on click" },
          { slug: "task/keyboard-mouse", title: "Keyboard-driven mouse" },
        ],
      },
      {
        slug: "events-change-input",
        title: "Events: change, input, cut, copy, paste",
        exercises: [{ slug: "task/deposit-calculator", title: "Deposit calculator" }],
      },
      {
        slug: "forms-submit",
        title: "Forms: event and method submit",
        exercises: [{ slug: "task/modal-dialog", title: "Modal form" }],
      },
    ],
  },
  {
    slug: "loading",
    title: "Document and resource loading",
    lessons: [
      {
        slug: "onload-ondomcontentloaded",
        title: "Page: DOMContentLoaded, load, beforeunload, unload",
        exercises: [],
      },
      { slug: "script-async-defer", title: "Scripts: async, defer", exercises: [] },
      {
        slug: "onload-onerror",
        title: "Resource loading: onload and onerror",
        exercises: [{ slug: "task/load-img-callback", title: "Load images with a callback" }],
      },
    ],
  },
  {
    slug: "ui-misc",
    title: "Miscellaneous",
    lessons: [
      { slug: "mutation-observer", title: "Mutation observer", exercises: [] },
      { slug: "selection-range", title: "Selection and Range", exercises: [] },
      {
        slug: "event-loop",
        title: "Event loop: microtasks and macrotasks",
        exercises: [
          { slug: "task/micro-macro-queue", title: "What will be the output of this code?" },
        ],
      },
    ],
  },
  {
    slug: "frames-and-windows",
    title: "Frames and windows",
    lessons: [
      { slug: "popup-windows", title: "Popups and window methods", exercises: [] },
      { slug: "cross-window-communication", title: "Cross-window communication", exercises: [] },
      { slug: "clickjacking", title: "The clickjacking attack", exercises: [] },
    ],
  },
  {
    slug: "binary",
    title: "Binary data, files",
    lessons: [
      {
        slug: "arraybuffer-binary-arrays",
        title: "ArrayBuffer, binary arrays",
        exercises: [{ slug: "task/concat", title: "Concatenate typed arrays" }],
      },
      { slug: "text-decoder", title: "TextDecoder and TextEncoder", exercises: [] },
      { slug: "blob", title: "Blob", exercises: [] },
      { slug: "file", title: "File and FileReader", exercises: [] },
    ],
  },
  {
    slug: "network",
    title: "Network requests",
    lessons: [
      {
        slug: "fetch",
        title: "Fetch",
        exercises: [{ slug: "task/fetch-users", title: "Fetch users from GitHub" }],
      },
      { slug: "formdata", title: "FormData", exercises: [] },
      { slug: "fetch-progress", title: "Fetch: Download progress", exercises: [] },
      { slug: "fetch-abort", title: "Fetch: Abort", exercises: [] },
      {
        slug: "fetch-crossorigin",
        title: "Fetch: Cross-Origin Requests",
        exercises: [{ slug: "task/do-we-need-origin", title: "Why do we need Origin?" }],
      },
      { slug: "fetch-api", title: "Fetch API", exercises: [] },
      { slug: "url", title: "URL objects", exercises: [] },
      { slug: "xmlhttprequest", title: "XMLHttpRequest", exercises: [] },
      { slug: "resume-upload", title: "Resumable file upload", exercises: [] },
      { slug: "long-polling", title: "Long polling", exercises: [] },
      { slug: "websocket", title: "WebSocket", exercises: [] },
      { slug: "server-sent-events", title: "Server Sent Events", exercises: [] },
    ],
  },
  {
    slug: "data-storage",
    title: "Storing data in the browser",
    lessons: [
      { slug: "cookie", title: "Cookies, document.cookie", exercises: [] },
      {
        slug: "localstorage",
        title: "LocalStorage, sessionStorage",
        exercises: [{ slug: "task/form-autosave", title: "Autosave a form field" }],
      },
      { slug: "indexeddb", title: "IndexedDB", exercises: [] },
    ],
  },
  {
    slug: "animation",
    title: "Animation",
    lessons: [
      { slug: "bezier-curve", title: "Bezier curve", exercises: [] },
      {
        slug: "css-animations",
        title: "CSS-animations",
        exercises: [
          { slug: "task/animate-logo-css", title: "Animate a plane (CSS)" },
          { slug: "task/animate-logo-bezier-css", title: "Animate the flying plane (CSS)" },
          { slug: "task/animate-circle", title: "Animated circle" },
          { slug: "task/animate-circle-callback", title: "Animated circle with callback" },
        ],
      },
      {
        slug: "js-animation",
        title: "JavaScript animations",
        exercises: [
          { slug: "task/animate-ball", title: "Animate the bouncing ball" },
          { slug: "task/animate-ball-hops", title: "Animate the ball bouncing to the right" },
        ],
      },
    ],
  },
  {
    slug: "web-components",
    title: "Web components",
    lessons: [
      { slug: "webcomponents-intro", title: "From the orbital height", exercises: [] },
      {
        slug: "custom-elements",
        title: "Custom elements",
        exercises: [{ slug: "task/live-timer", title: "Live timer element" }],
      },
      { slug: "shadow-dom", title: "Shadow DOM", exercises: [] },
      { slug: "template-element", title: "Template element", exercises: [] },
      { slug: "slots-composition", title: "Shadow DOM slots, composition", exercises: [] },
      { slug: "shadow-dom-style", title: "Shadow DOM styling", exercises: [] },
      { slug: "shadow-dom-events", title: "Shadow DOM and events", exercises: [] },
    ],
  },
  {
    slug: "regular-expressions",
    title: "Regular expressions",
    lessons: [
      { slug: "regexp-introduction", title: "Patterns and flags", exercises: [] },
      { slug: "regexp-character-classes", title: "Character classes", exercises: [] },
      { slug: "regexp-unicode", title: 'Unicode: flag "u" and class \\p{...}', exercises: [] },
      {
        slug: "regexp-anchors",
        title: "Anchors: string start ^ and end $",
        exercises: [{ slug: "task/start-end", title: "Regexp ^$" }],
      },
      {
        slug: "regexp-multiline-mode",
        title: 'Multiline mode of anchors ^ $, flag "m"',
        exercises: [],
      },
      {
        slug: "regexp-boundary",
        title: "Word boundary: \\b",
        exercises: [{ slug: "task/find-time-hh-mm", title: "Find the time" }],
      },
      { slug: "regexp-escaping", title: "Escaping, special characters", exercises: [] },
      {
        slug: "regexp-character-sets-and-ranges",
        title: "Sets and ranges [...]",
        exercises: [
          { slug: "task/find-range-1", title: "Java[^script]" },
          { slug: "task/find-time-2-formats", title: "Find the time as hh:mm or hh-mm" },
        ],
      },
      {
        slug: "regexp-quantifiers",
        title: "Quantifiers +, *, ? and {n}",
        exercises: [
          { slug: "task/find-text-manydots", title: 'How to find an ellipsis "..." ?' },
          { slug: "task/find-html-colors-6hex", title: "Regexp for HTML colors" },
        ],
      },
      {
        slug: "regexp-greedy-and-lazy",
        title: "Greedy and lazy quantifiers",
        exercises: [
          { slug: "task/lazy-greedy", title: "A match for /d+? d+?/" },
          { slug: "task/find-html-comments", title: "Find HTML comments" },
          { slug: "task/find-html-tags-greedy-lazy", title: "Find HTML tags" },
        ],
      },
      {
        slug: "regexp-groups",
        title: "Capturing groups",
        exercises: [
          { slug: "task/test-mac", title: "Check MAC-address" },
          { slug: "task/find-webcolor-3-or-6", title: "Find color in the format #abc or #abcdef" },
          { slug: "task/find-decimal-numbers", title: "Find all numbers" },
          { slug: "task/parse-expression", title: "Parse an expression" },
        ],
      },
      {
        slug: "regexp-backreferences",
        title: "Backreferences in pattern: \\N and \\k<name>",
        exercises: [],
      },
      {
        slug: "regexp-alternation",
        title: "Alternation (OR) |",
        exercises: [
          { slug: "task/find-programming-language", title: "Find programming languages" },
          { slug: "task/find-matching-bbtags", title: "Find bbtag pairs" },
          { slug: "task/match-quoted-string", title: "Find quoted strings" },
          { slug: "task/match-exact-tag", title: "Find the full tag" },
        ],
      },
      {
        slug: "regexp-lookahead-lookbehind",
        title: "Lookahead and lookbehind",
        exercises: [
          { slug: "task/find-non-negative-integers", title: "Find non-negative integers" },
          { slug: "task/insert-after-head", title: "Insert After Head" },
        ],
      },
      {
        slug: "regexp-catastrophic-backtracking",
        title: "Catastrophic backtracking",
        exercises: [],
      },
      { slug: "regexp-sticky", title: 'Sticky flag "y", searching at position', exercises: [] },
      { slug: "regexp-methods", title: "Methods of RegExp and String", exercises: [] },
    ],
  },
];
