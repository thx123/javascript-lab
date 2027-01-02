# tests/

Automated checks for the interactive learning map.

- `content.test.js`: Node built-in test runner suite (`npm run test:content`) that validates topic/lesson ordering, slug uniqueness, step fields, `trace()` indices, project line ranges, and search words.
- `text.test.js`: checks the marks in the texts, and that both sides of a code comparison do the same.
- `typescript.test.js`: runs the TypeScript examples and exercises through the real compiler. It must reject exactly the lines the page marks as errors. An exercise must also match its step's JavaScript.
- `feedback.test.js`: checks issue links, giscus settings and theme mapping.
- `private.test.js`: looks for personal details and keys, because this repo is public.
- [`browser/`](browser/README.md): Playwright end-to-end tests run in Chrome, Firefox, and WebKit.
