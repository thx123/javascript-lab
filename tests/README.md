# tests/

Automated checks for the interactive learning map.

- `content.test.js`: Node built-in test runner suite (`npm run test:content`) that validates topic/lesson ordering, slug uniqueness, step fields, `trace()` indices, project line ranges, and search words.
- `typescript.test.js`: checks each TypeScript exercise with the real compiler, that its mistake gives the error shown, and that its first function matches the step's JavaScript.
- `private.test.js`: looks for personal details and keys, because this repo is public.
- [`browser/`](browser/README.md): Playwright end-to-end tests run in Chrome, Firefox, and WebKit.
