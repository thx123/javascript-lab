# JavaScript lab

**[Open the lab](https://thx123.github.io/javascript-lab/)**. It runs in your browser, with nothing to install.

- **Learn together:** follow one small example through eight steps, from variables to streaming text. Link to a step with its number, such as [#pair/5](https://thx123.github.io/javascript-lab/#pair/5).
- **Project paths:** trace the code of small projects, step by step.
- **Topic map:** see which JavaScript and browser topics build on each other.
- **[TypeScript](https://thx123.github.io/javascript-lab/#typescript):** once JavaScript feels familiar, see what types add to nine of those topics.

The code is plain HTML, CSS and JavaScript modules, with no build step. Start with [`src/main.js`](src/main.js), or see one step of the lab in [`content/steps/`](content/steps/). Optional topic comments use [giscus](https://giscus.app/) (GitHub Discussions), which loads only after you click "Like or comment" or return from its sign in; settings live in [`src/feedback-config.js`](src/feedback-config.js) (empty `categoryId` to switch comments off).

## Work on it

```bash
npm ci
npx playwright install     # once: Chrome, Firefox and Safari's engine
npm start                  # http://localhost:8080/
npm test                   # content checks, then all three browsers
npm run format
```

The [`tests/`](tests/README.md) folder explains each check, and [`scripts/`](scripts/README.md) holds the local server. Open a pull request for each change. Merging it to `main` updates the live site.

## About

Lessons and exercises link to [The Modern JavaScript Tutorial](https://javascript.info/). The TypeScript page links to the [TypeScript](https://www.typescriptlang.org/) Handbook and Playground. This is an independent study aid, not affiliated with either site.
