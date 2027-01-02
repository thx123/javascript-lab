# tests/browser/

Playwright end-to-end tests (`npm run test:browser`) that use the page like a visitor across Chrome, Firefox, and WebKit.

- `fixture.js`: shared Playwright fixture that fails any test if the page reports a script error.
- `lab.spec.js`: tests for "Learn together" interactive steps and cancellation.
- `navigation.spec.js`: tests for tabs, URL hash links, and moving between views.
- `typescript.spec.js`: tests for the "TypeScript" view and the pointers that lead to it.
- `tips.spec.js`: tests for the dotted phrases that open a small box, and for rows with links.
- `page.spec.js`: tests for page chrome such as the "New here?" guide dialog.
- `feedback.spec.js`: tests for "Suggest a fix" and on-demand "Like or comment" (giscus) behavior.
