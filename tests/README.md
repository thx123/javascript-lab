# tests/

Automated checks for the interactive learning map.

- `content.test.js`: Node built-in test runner suite (`npm run test:content`) that validates topic/lesson ordering, slug uniqueness, step fields, `trace()` indices, project line ranges, and search words.
- `private.test.js`: looks for personal details and keys, because this repo is public.
- [`browser/`](browser/README.md): Playwright end-to-end tests run in Chrome, Firefox, and WebKit.
