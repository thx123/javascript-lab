# src/

Plain ES modules that power the page with no build step. Start with `main.js`.

- `main.js`: starts the page and turns clicks and keyboard shortcuts into view changes.
- `state.js`: current view, selected step, project, and topic (0-based positions).
- `links.js`: keeps the URL hash in sync with the view (`#pair/5`, `#path/2/3`, `#async`) so views are shareable and Back works.
- `storage.js`: safe `localStorage` wrapper for remembered choices (nothing depends on storage being available).
- `dom.js`: shared DOM helpers (`$`, `$$`, HTML escaping, announcements, and highlighting).
- `text.js`: turns the marks in the texts into HTML (see [`content/`](../content/README.md#writing-the-texts)).
- `tips.js`: opens, closes and places the small boxes behind dotted phrases. Python Lab uses the same `text.js` and `tips.js`, so change both labs together.
- `icons.js`: inline SVG icon helpers.
- `theme.js`: color theme switcher (`index.html` applies a remembered theme early to avoid a flash).
- `feedback.js`, `feedback-config.js`: "Suggest a fix" link and on-demand "Like or comment" widget (giscus).
- `guide.js`: the "New here?" button and the guide dialog it opens.
- `catalog.js`: looks up topics, lessons, and exercises by slug and builds links to them.
- `search.js`: search box and result rendering.
- `lab.js`: "Learn together" view, running one example step by step.
- `projects.js`: "Project paths" view, highlighting small projects one step at a time.
- `map.js`: "Topic map" view showing how topics build on each other.
- `map-lines.js`: draws the connecting lines between topics on the map.
- `typescript.js`: "TypeScript" view, the pointer below a topic's lessons, and the exercise in a lab step.
- `topic-details.js`: side panel beside the map with a topic's summary, study pair, lessons, and exercises.
