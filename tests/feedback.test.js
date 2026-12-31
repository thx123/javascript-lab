// Unit tests for "Suggest a fix" links, giscus settings and sign-in URL cleanup.
import assert from "node:assert/strict";
import { test } from "node:test";
import { giscus, siteUrl } from "../src/feedback-config.js";
import {
  commentsEnabled,
  giscusDataset,
  giscusTheme,
  hasGiscusParam,
  issueUrl,
  topicUrl,
  urlWithoutGiscus,
} from "../src/feedback.js";

test("feedback config points to javascript-lab with Announcements", () => {
  assert.equal(siteUrl, "https://thx123.github.io/javascript-lab/");
  assert.equal(giscus.repo, "thx123/javascript-lab");
  assert.equal(giscus.repoId, "R_kgDOWh1lqw");
  assert.equal(giscus.category, "Announcements");
  assert.equal(giscus.categoryId, "DIC_kwDOWh1lq84DO303");
  assert.equal(commentsEnabled(giscus), true);
  assert.equal(commentsEnabled({ ...giscus, categoryId: "" }), false);
  assert.equal(commentsEnabled({ ...giscus, categoryId: "   " }), false);
});

test("issueUrl builds a public GitHub issue link for the topic", () => {
  const url = new URL(issueUrl({ title: "Async / await and Button state", hash: "pair/5" }));
  assert.equal(url.origin, "https://github.com");
  assert.equal(url.pathname, "/thx123/javascript-lab/issues/new");
  assert.equal(url.searchParams.get("title"), "Fix: Async / await and Button state");
  const body = url.searchParams.get("body");
  assert.ok(body.includes("https://thx123.github.io/javascript-lab/#pair/5"));
  assert.ok(body.includes("What should change?"));
  assert.ok(!body.includes("localhost"));
});

test("topicUrl strips any leading hash", () => {
  assert.equal(
    topicUrl("https://thx123.github.io/javascript-lab/", "#async"),
    "https://thx123.github.io/javascript-lab/#async",
  );
  assert.equal(
    topicUrl("https://thx123.github.io/javascript-lab/", "typescript"),
    "https://thx123.github.io/javascript-lab/#typescript",
  );
});

test("giscusTheme maps system, light and dark", () => {
  assert.equal(giscusTheme("light"), "light");
  assert.equal(giscusTheme("dark"), "dark");
  assert.equal(giscusTheme("system"), "preferred_color_scheme");
  assert.equal(giscusTheme(""), "preferred_color_scheme");
  assert.equal(giscusTheme(undefined), "preferred_color_scheme");
});

test("giscusDataset sets specific mapping, strict mode, reactions and input position", () => {
  const data = giscusDataset({ term: "pair/async-await", theme: "dark" });
  assert.deepEqual(data, {
    repo: "thx123/javascript-lab",
    repoId: "R_kgDOWh1lqw",
    category: "Announcements",
    categoryId: "DIC_kwDOWh1lq84DO303",
    mapping: "specific",
    term: "pair/async-await",
    strict: "1",
    reactionsEnabled: "1",
    emitMetadata: "0",
    inputPosition: "top",
    theme: "dark",
    lang: "en",
  });
});

test("sign-in query helpers drop only the giscus token and preserve the hash", () => {
  assert.equal(hasGiscusParam("?giscus=abc"), true);
  assert.equal(hasGiscusParam("?foo=1&giscus=abc"), true);
  assert.equal(hasGiscusParam("?foo=1"), false);
  assert.equal(
    urlWithoutGiscus(
      "https://thx123.github.io/javascript-lab/?foo=1&giscus=secret#async",
      "#async",
    ),
    "https://thx123.github.io/javascript-lab/?foo=1#async",
  );
  assert.equal(
    urlWithoutGiscus("https://thx123.github.io/javascript-lab/?giscus=secret", "#pair/5"),
    "https://thx123.github.io/javascript-lab/#pair/5",
  );
});
