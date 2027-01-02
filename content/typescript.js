// "TypeScript": what to learn after JavaScript, in order. Each stop continues a topic on the map,
// and also appears at the end of that topic's lessons.
//   topic  The map topic it builds on.
//   known  What the learner has already seen in JavaScript.
//   adds   What TypeScript adds to it. It must make sense alone, because the map shows only this.
//   file   Another file that the example imports, shown above it: { name, code }.
//   code   A short example. TypeScript must reject exactly the lines marked "// Error".
//   read   A page of the TypeScript Handbook.
//   step   A lab step with a TypeScript exercise, counted from 1.
export const typescriptStops = [
  {
    topic: "first-steps",
    title: "Keep a variable to one kind of value",
    known: "A variable can hold text, a number, or true or false.",
    adds: "TypeScript remembers what kind of value a variable starts with, and points it out if you put in another kind.",
    code: `let count = 3;
count = 4;
count = "five"; // Error: count holds a number`,
    read: {
      path: "2/everyday-types.html#type-annotations-on-variables",
      label: "Types on variables",
    },
  },
  {
    topic: "object-basics",
    title: "Describe an object",
    known: "An object groups related values under names.",
    adds: "Describe an object once, and TypeScript points out misspelled names wherever you use it.",
    code: `type User = { name: string };

const user: User = { name: "Ada" };
console.log(user.nmae); // Error: no such name`,
    read: { path: "2/objects.html", label: "Object types" },
  },
  {
    topic: "advanced-functions",
    title: "Say what goes in and what comes out",
    known: "A function takes values and can return one.",
    adds: "Name the types a function takes and returns, and TypeScript checks every call.",
    code: `function greet(name: string): string {
  return "Hello, " + name;
}

greet("Ada");
greet(42); // Error: 42 is not text`,
    read: { path: "2/everyday-types.html#functions", label: "Types on functions" },
  },
  {
    topic: "document",
    title: "Check that an element is there",
    known: "`querySelector()` finds an element, or gives you `null`.",
    adds: "An element might not be on the page, so TypeScript asks you to check before you use it.",
    code: `const box = document.querySelector("textarea");

box.value = "Hi"; // Error: box may be null
if (box) box.value = "Hi";`,
    read: {
      path: "dom-manipulation.html#the-queryselector-and-queryselectorall-methods",
      label: "Finding elements",
    },
  },
  {
    topic: "async",
    title: "Say what a promise will give you",
    known: "A promise stands for a result you’ll get later.",
    adds: "Say what type a promise will give you, and TypeScript can catch a forgotten `await`.",
    code: `async function getCount(): Promise<number> {
  return 3;
}

async function show() {
  const count = getCount();
  console.log(count + 1); // Error: count is a promise
}

show();`,
    read: {
      path: "2/everyday-types.html#functions-which-return-promises",
      label: "Functions that return promises",
    },
    step: 5,
  },
  {
    topic: "error-handling",
    title: "Check what you caught",
    known: "`catch` gives you whatever was thrown, which is usually an `Error`.",
    adds: "A caught error could be anything, so TypeScript asks you to check it before you use it.",
    code: `try {
  JSON.parse("oops");
} catch (error) {
  console.log(error.message); // Error: not checked yet
  if (error instanceof Error) console.log(error.message);
}`,
    read: { path: "2/narrowing.html#instanceof-narrowing", label: "Narrowing with instanceof" },
  },
  {
    topic: "classes",
    title: "List a class’s fields",
    known: "In JavaScript, a constructor can put any property on `this`.",
    adds: "List the fields a class has, and TypeScript points out any you misspell or forget to list.",
    code: `class Clock {
  seconds: number;

  constructor() {
    this.seconds = 0;
    this.minutes = 0; // Error: not listed above
  }
}`,
    read: { path: "2/classes.html#fields", label: "Fields" },
  },
  {
    topic: "modules",
    title: "Share a type between files",
    known: "A module exports the functions and values other files need.",
    adds: "You can export a type from one file and import it in another. Types disappear before your code runs.",
    file: { name: "user.ts", code: "export type User = { name: string };" },
    code: `import type { User } from "./user";

const user: User = { name: 42 }; // Error: name is text`,
    read: { path: "2/modules.html#import-type", label: "Importing types" },
  },
  {
    topic: "generators-iterators",
    title: "Say what each yield gives you",
    known: "A generator hands out one value at a time.",
    adds: "Name the type a generator yields, and TypeScript checks every `yield`.",
    code: `function* countdown(): Generator<number> {
  yield 3;
  yield 2;
  yield "one"; // Error: not a number
}`,
    read: {
      path: "release-notes/typescript-3-6.html#stricter-generators",
      label: "Types for generators",
    },
  },
];
