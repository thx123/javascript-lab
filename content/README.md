# content/

The words, links, and code examples shown on the page. Everything here is copied to the public `javascript-lab` site, so keep personal details out.

- `topics.js`: the topics on the map, in the same order as `lessons.js` (part, parent topic, summary links, and study pair).
- `lessons.js`: every topic, lesson, and exercise from the javascript.info tutorial map, keyed by slug.
- `projects.js`: small projects walked through one step at a time, with highlighted line ranges and related tasks.
- `typescript.js`: what to learn after JavaScript. Each stop continues a topic on the map.
- `search-words.js`: extra search keywords mapped to topic or lesson slugs.
- [`steps/`](steps/README.md): the eight ordered steps of "Learn together".

## Writing the texts

Say less, and show more. The texts are plain text with these marks, never HTML:

| Write | To get | When |
|---|---|---|
| A sentence or two | A paragraph | One idea, an order of events, or a cause and its effect |
| `` `code` `` | Code | Anything that is typed in code |
| `**word**` | Bold | A new word, or the word that tells rows apart |
| `* name :: meaning` on every line of a block | Two columns | Two to five things of the same kind. Keep the left side short |
| `* item` on every line of a block | A bullet list | Two to five short points that don't fit in columns |
| `compare` in a step | Code side by side, below the intro | Two ways to do the same thing. A test runs both |
| `[[phrase \| detail]]` | A dotted phrase that opens its detail on hover, tap or keyboard focus | Extra: a reason or a rare case. One thing per tip |
| `[label\|slug]` in a topic's `summary` | A link to that lesson | |

- Leave a blank line between blocks (`\n\n`).
- Keep what the example or an exercise needs in plain sight, never only in a tip.
- A tip's phrase has one to four words that say what is inside. It can't be in a button, a folded part's title or a label; a test checks this.
- Titles, names and `trace` labels are shown as they are, without marks.
