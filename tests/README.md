# tests/

Automated checks for the interactive learning map.

- `content.test.js`: Node built-in test runner suite (`npm run test:content`) that validates topic/lesson ordering, slug uniqueness, step fields, `trace()` indices, project line ranges, and search words.
- `typescript.test.js`: runs the TypeScript examples and exercises through the real compiler. It must reject exactly the lines the page marks as errors. An exercise must also match its step's JavaScript.
- `feedback.test.js`: checks issue links, giscus settings, theme mapping, and sign-in address cleanup.
- `private.test.js`: looks for personal details and keys, because this repo is public.
- [`browser/`](browser/README.md): Playwright end-to-end tests run in Chrome, Firefox, and WebKit.
