// "Suggest a fix" link and on-demand "Like or comment" (giscus) behavior.
import { test, expect } from "./fixture.js";

// Mirrors the parts of https://giscus.app/client.js that matter to the page:
// reads dataset + .giscus id + giscus:backlink + localStorage session, handles sign-out reload,
// and mounts an iframe on https://giscus.app so cross-origin postMessage works as in production.
const clientStub = `(() => {
  window.__giscusRuns = (window.__giscusRuns || 0) + 1;
  const script = document.currentScript;
  const origin = new URL(script.src).origin;
  const current = new URL(location.href);
  let token = current.searchParams.get("giscus") || "";
  current.searchParams.delete("giscus");
  current.hash = "";
  const clean = current.toString();
  if (token) {
    localStorage.setItem("giscus-session", JSON.stringify(token));
    history.replaceState(undefined, document.title, clean);
  } else {
    const saved = localStorage.getItem("giscus-session");
    if (saved) token = JSON.parse(saved);
  }
  const data = script.dataset;
  const container = document.querySelector(".giscus");
  const backlink = document.querySelector('meta[name="giscus:backlink"]')?.content || clean;
  const params = new URLSearchParams({
    origin: container?.id ? clean + "#" + container.id : clean,
    session: token,
    theme: data.theme || "",
    reactionsEnabled: data.reactionsEnabled || "1",
    emitMetadata: data.emitMetadata || "0",
    inputPosition: data.inputPosition || "bottom",
    repo: data.repo || "",
    repoId: data.repoId || "",
    category: data.category || "",
    categoryId: data.categoryId || "",
    strict: data.strict || "0",
    term: data.term || "",
    backLink: backlink,
  });
  const lang = data.lang ? "/" + data.lang : "";
  const frame = document.createElement("iframe");
  frame.className = "giscus-frame";
  frame.title = "Comments";
  frame.src = origin + lang + "/widget?" + params;
  const css = document.getElementById("giscus-css") || document.createElement("link");
  css.id = "giscus-css";
  css.rel = "stylesheet";
  css.href = origin + "/default.css";
  document.head.prepend(css);
  if (container) {
    container.replaceChildren(frame);
  } else {
    const box = document.createElement("div");
    box.className = "giscus";
    box.append(frame);
    script.insertAdjacentElement("afterend", box);
  }
  window.addEventListener("message", event => {
    if (event.origin !== origin || event.source !== frame.contentWindow) return;
    if (event.data?.giscus?.resizeHeight) {
      frame.style.height = event.data.giscus.resizeHeight + "px";
    }
    if (event.data?.giscus?.signOut) {
      localStorage.removeItem("giscus-session");
      params.delete("session");
      frame.src = origin + lang + "/widget?" + params;
    }
  });
})();`;

const widgetHtml = (url, { lateListener = false } = {}) => {
  const params = new URL(url).searchParams;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => `&#${ch.charCodeAt(0)};`);
  const boot = lateListener ? `setTimeout(init, 30);` : `init();`;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><style>
  body { margin: 0; font: 14px/1.4 system-ui, sans-serif; color: #666; }
  .box { padding: 12px 14px; border: 1px solid rgba(128,128,128,.35); border-radius: 10px; }
</style></head>
<body>
<div class="box" id="stub"
  data-repo="${esc(params.get("repo"))}"
  data-repo-id="${esc(params.get("repoId"))}"
  data-category="${esc(params.get("category"))}"
  data-category-id="${esc(params.get("categoryId"))}"
  data-term="${esc(params.get("term"))}"
  data-strict="${esc(params.get("strict"))}"
  data-reactions="${esc(params.get("reactionsEnabled"))}"
  data-input-position="${esc(params.get("inputPosition"))}"
  data-origin="${esc(params.get("origin"))}"
  data-backlink="${esc(params.get("backLink"))}"
  data-session="${esc(params.get("session"))}"
  data-theme="${esc(params.get("theme"))}"
  data-updates="0">
  <strong id="term">${esc(params.get("term"))}</strong>
  <div id="theme">Theme: ${esc(params.get("theme"))}</div>
  <button type="button" id="signout">Sign out</button>
</div>
<script>
  const box = document.getElementById("stub");
  function init() {
    window.addEventListener("message", event => {
      const theme = event.data?.giscus?.setConfig?.theme;
      if (!theme) return;
      box.dataset.theme = theme;
      box.dataset.updates = String(Number(box.dataset.updates) + 1);
      document.getElementById("theme").textContent = "Theme: " + theme;
    });
    document.getElementById("signout").addEventListener("click", () => {
      parent.postMessage({ giscus: { signOut: true } }, "*");
    });
    parent.postMessage({ giscus: { resizeHeight: 110 } }, "*");
  }
  ${boot}
</script>
</body></html>`;
};

async function stubGiscus(
  page,
  { categoryId = "DIC_test", onClient, onWidget, lateListener = false } = {},
) {
  const requests = [];
  let widgetLoads = 0;
  await page.route("**/src/feedback-config.js", route =>
    route.fulfill({
      contentType: "application/javascript",
      body: `export const siteUrl = "https://thx123.github.io/javascript-lab/";
export const giscus = { repo: "thx123/javascript-lab", repoId: "R_kgDOWh1lqw", category: "Announcements", categoryId: ${JSON.stringify(categoryId)} };`,
    }),
  );
  await page.route("https://giscus.app/**", async route => {
    const url = route.request().url();
    requests.push(url);
    if (url.endsWith("/client.js")) {
      if (onClient) return onClient(route);
      return route.fulfill({
        contentType: "application/javascript",
        headers: { "cache-control": "no-store" },
        body: clientStub,
      });
    }
    if (url.endsWith("/default.css")) {
      return route.fulfill({
        contentType: "text/css",
        body: ".giscus, .giscus-frame { width: 100%; border: 0; }",
      });
    }
    widgetLoads++;
    if (onWidget) return onWidget(route, url);
    return route.fulfill({
      contentType: "text/html",
      body: widgetHtml(url, { lateListener }),
    });
  });
  return {
    requests,
    get widgetLoads() {
      return widgetLoads;
    },
  };
}

const visibleOpenButton = page => page.locator(".topic-feedback-open").filter({ visible: true });
const visibleFixLink = page => page.locator(".topic-feedback-fix").filter({ visible: true });

test("nothing is requested from giscus.app until the visitor clicks", async ({ page }) => {
  const giscus = await stubGiscus(page);
  for (const hash of ["#pair/1", "#path/1/1", "#async", "#typescript"]) {
    await page.goto(`./${hash}`);
    await expect(visibleOpenButton(page)).toBeVisible();
    await expect(page.locator(".topic-feedback-note").filter({ visible: true })).toContainText(
      /GitHub.*account/i,
    );
  }
  expect(giscus.requests).toEqual([]);
});

test("an empty categoryId hides the comments button while keeping Suggest a fix", async ({
  page,
}) => {
  const giscus = await stubGiscus(page, { categoryId: "" });
  await page.goto("./?giscus=old-token#async");
  await expect(page.locator("#detail h2")).toBeVisible();
  await expect(page.locator(".topic-feedback-open")).toHaveCount(0);
  await expect(visibleFixLink(page)).toBeVisible();
  await expect(page).toHaveURL(/#async$/);
  expect(new URL(page.url()).searchParams.has("giscus")).toBe(false);
  expect(await page.evaluate(() => localStorage.getItem("giscus-session"))).toBeNull();
  expect(giscus.requests).toEqual([]);
});

test("an empty giscus query parameter is removed without loading comments", async ({ page }) => {
  const giscus = await stubGiscus(page);
  await page.goto("./?giscus=#pair/5");
  await expect(page.locator("#workshop h2")).toBeVisible();
  await expect(page).toHaveURL(/#pair\/5$/);
  expect(new URL(page.url()).searchParams.has("giscus")).toBe(false);
  await expect(visibleOpenButton(page)).toBeVisible();
  expect(giscus.requests).toEqual([]);
});

for (const { hash, term, containerId, backlink, issueTitle, issueHash } of [
  {
    hash: "#pair/5",
    term: "pair/async-await",
    containerId: "pair/5",
    backlink: "https://thx123.github.io/javascript-lab/#pair/5",
    issueTitle: "Fix: Async / await and Button state",
    issueHash: "pair/5",
  },
  {
    hash: "#path/2/3",
    term: "project/filter-a-list",
    containerId: "path/2/3",
    backlink: "https://thx123.github.io/javascript-lab/#path/2/1",
    issueTitle: "Fix: Filter a list",
    issueHash: "path/2/3",
  },
  {
    hash: "#async",
    term: "topic/async",
    containerId: "async",
    backlink: "https://thx123.github.io/javascript-lab/#async",
    issueTitle: "Fix: Promises & async",
    issueHash: "async",
  },
  {
    hash: "#typescript",
    term: "typescript",
    containerId: "typescript",
    backlink: "https://thx123.github.io/javascript-lab/#typescript",
    issueTitle: "Fix: TypeScript",
    issueHash: "typescript",
  },
]) {
  test(`Suggest a fix and Like or comment match ${hash}`, async ({ page }) => {
    await stubGiscus(page);
    await page.goto(`./${hash}`);

    const fix = visibleFixLink(page);
    await expect(fix).toHaveAttribute("target", "_blank");
    await expect(fix).toHaveAttribute("rel", "noopener");
    await expect(fix.locator("svg")).toHaveCount(1);
    const url = new URL(await fix.getAttribute("href"));
    expect(url.origin + url.pathname).toBe("https://github.com/thx123/javascript-lab/issues/new");
    expect(url.searchParams.get("title")).toBe(issueTitle);
    expect(url.searchParams.get("body")).toContain(
      `https://thx123.github.io/javascript-lab/#${issueHash}`,
    );
    expect(url.searchParams.get("body")).toContain("What should change?");
    expect(url.href).not.toContain("127.0.0.1");

    await visibleOpenButton(page).click();
    await expect(page.locator(".giscus")).toHaveCount(1);
    const stub = page.frameLocator("iframe.giscus-frame").locator("#stub");
    await expect(stub).toHaveAttribute("data-repo", "thx123/javascript-lab");
    await expect(stub).toHaveAttribute("data-repo-id", "R_kgDOWh1lqw");
    await expect(stub).toHaveAttribute("data-category", "Announcements");
    await expect(stub).toHaveAttribute("data-category-id", "DIC_test");
    await expect(stub).toHaveAttribute("data-term", term);
    await expect(stub).toHaveAttribute("data-strict", "1");
    await expect(stub).toHaveAttribute("data-reactions", "1");
    await expect(stub).toHaveAttribute("data-input-position", "top");
    await expect(stub).toHaveAttribute("data-origin", new RegExp(`#${containerId}$`));
    await expect(stub).toHaveAttribute("data-backlink", backlink);
    await expect(page.locator(".giscus")).not.toHaveAttribute("id");
    await expect(page.locator(".topic-feedback-thread").filter({ visible: true })).toBeFocused();
  });
}

test("moving to another topic removes previous comments, but project steps keep them open", async ({
  page,
}) => {
  const giscus = await stubGiscus(page);
  await page.goto("./#path/2/1");
  await visibleOpenButton(page).click();
  const stub = page.frameLocator("iframe.giscus-frame").locator("#stub");
  await expect(stub).toHaveAttribute("data-term", "project/filter-a-list");
  expect(giscus.widgetLoads).toBe(1);

  // Clicking another step inside the same project keeps the open widget without reloading it,
  // and does not re-add the removed container id.
  await page.getByRole("button", { name: /Match text consistently/ }).click();
  await expect(page.locator(".giscus")).toHaveCount(1);
  await expect(page.locator(".giscus")).not.toHaveAttribute("id");
  await expect(stub).toHaveAttribute("data-term", "project/filter-a-list");
  expect(giscus.widgetLoads).toBe(1);
  const fixUrl = new URL(await visibleFixLink(page).getAttribute("href"));
  expect(fixUrl.searchParams.get("body")).toContain(
    "https://thx123.github.io/javascript-lab/#path/2/3",
  );

  // Changing step via hash, searching, pressing Back, and clearing search keeps comments open.
  await page.evaluate(() => {
    location.hash = "#path/2/4";
  });
  await expect(page).toHaveURL(/#path\/2\/4$/);
  const search = page.getByRole("searchbox");
  await search.fill("abort");
  await expect(page.locator("#matches")).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/#path\/2\/3$/);
  await page.keyboard.press("Escape");
  await expect(page.locator("#matches")).toBeHidden();
  await expect(stub).toHaveAttribute("data-term", "project/filter-a-list");
  expect(giscus.widgetLoads).toBe(1);

  // Switching to another project removes the old comments.
  await page.getByRole("button", { name: "Save a draft" }).click();
  await expect(page.locator(".giscus")).toHaveCount(0);
  await expect(visibleOpenButton(page)).toBeVisible();

  // Opening comments on Save a draft, then switching tabs, removes the hidden widget too.
  await visibleOpenButton(page).click();
  await expect(page.locator(".giscus")).toHaveCount(1);
  await page.getByRole("button", { name: "Topic map" }).click();
  await expect(page.locator(".giscus")).toHaveCount(0);
  await expect(visibleOpenButton(page)).toBeVisible();
});

test("switching quickly between topics never puts a widget under the wrong one", async ({
  page,
}) => {
  let releaseFirst;
  await stubGiscus(page, {
    onClient: async route => {
      await new Promise(resolve => {
        releaseFirst = resolve;
      });
      await route.fulfill({
        contentType: "application/javascript",
        headers: { "cache-control": "no-store" },
        body: clientStub,
      });
    },
  });

  await page.goto("./#pair/1");
  await visibleOpenButton(page).click();
  await expect.poll(() => Boolean(releaseFirst)).toBe(true);
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator("#workshop h2")).toHaveText("Who calls the function?");
  releaseFirst();
  await expect.poll(() => page.evaluate(() => window.__giscusRuns || 0)).toBe(1);
  await expect(page.locator(".giscus")).toHaveCount(0);
  await expect(page.locator("iframe.giscus-frame")).toHaveCount(0);
  await expect(visibleOpenButton(page)).toBeVisible();
});

test("a late script from an earlier topic cannot replace the current topic's widget", async ({
  page,
  browserName,
}) => {
  let releaseFirst;
  let calls = 0;
  await stubGiscus(page, {
    onClient: async route => {
      calls++;
      if (calls === 1) {
        await new Promise(resolve => {
          releaseFirst = resolve;
        });
      }
      await route.fulfill({
        contentType: "application/javascript",
        headers: { "cache-control": "no-store" },
        body: clientStub,
      });
    },
  });

  await page.goto("./#pair/2");
  await visibleOpenButton(page).click();
  await expect.poll(() => Boolean(releaseFirst)).toBe(true);
  await page.locator('[data-stage="2"]').click();
  await visibleOpenButton(page).click();
  const stub = page.frameLocator("iframe.giscus-frame").locator("#stub");
  if (browserName === "chromium") {
    // Chromium shares one request between both scripts, and runs them in either order.
    releaseFirst();
    await expect
      .poll(() => page.evaluate(() => window.__giscusRuns || 0))
      .toBeGreaterThanOrEqual(2);
  } else {
    // Release the first topic's script only after the second topic's widget is already showing.
    await expect(stub).toHaveAttribute("data-term", "pair/callbacks");
    releaseFirst();
    await expect.poll(() => page.evaluate(() => window.__giscusRuns)).toBe(3);
  }
  await expect(stub).toHaveAttribute("data-term", "pair/callbacks");
});

test("theme changes update an open widget via postMessage without reloading it", async ({
  page,
}) => {
  const giscus = await stubGiscus(page);
  await page.goto("./#pair/1");
  await visibleOpenButton(page).click();
  const stub = page.frameLocator("iframe.giscus-frame").locator("#stub");
  await expect(stub).toHaveAttribute("data-theme", "dark");

  const theme = page.getByRole("combobox", { name: "Color theme" });
  await theme.selectOption("light");
  await expect(stub).toHaveAttribute("data-theme", "light");
  await expect(stub).toHaveAttribute("data-updates", "1");

  await theme.selectOption("system");
  await expect(stub).toHaveAttribute("data-theme", "preferred_color_scheme");
  await expect(stub).toHaveAttribute("data-updates", "2");

  await theme.selectOption("dark");
  await expect(stub).toHaveAttribute("data-theme", "dark");
  await expect(stub).toHaveAttribute("data-updates", "3");
  expect(giscus.widgetLoads).toBe(1);
});

test("theme changed while the iframe response is held back is applied once ready", async ({
  page,
}) => {
  let releaseWidget;
  await stubGiscus(page, {
    lateListener: true,
    onWidget: async (route, url) => {
      await new Promise(resolve => {
        releaseWidget = resolve;
      });
      await route.fulfill({
        contentType: "text/html",
        body: widgetHtml(url, { lateListener: true }),
      });
    },
  });

  await page.goto("./#pair/1");
  await visibleOpenButton(page).click();
  await expect.poll(() => Boolean(releaseWidget)).toBe(true);
  await page.getByRole("combobox", { name: "Color theme" }).selectOption("light");
  releaseWidget();
  await expect(page.frameLocator("iframe.giscus-frame").locator("#stub")).toHaveAttribute(
    "data-theme",
    "light",
  );
});

test("theme stays right after client.js reloads the iframe on sign out", async ({ page }) => {
  const giscus = await stubGiscus(page);
  await page.goto("./?giscus=secret-token#pair/1");
  const frame = page.frameLocator("iframe.giscus-frame");
  await expect(frame.locator("#stub")).toHaveAttribute("data-theme", "dark");

  await page.getByRole("combobox", { name: "Color theme" }).selectOption("light");
  await expect(frame.locator("#stub")).toHaveAttribute("data-theme", "light");

  await frame.locator("#signout").click();
  await expect.poll(() => giscus.widgetLoads).toBe(2);
  await expect(frame.locator("#stub")).toHaveAttribute("data-session", "");
  await expect(frame.locator("#stub")).toHaveAttribute("data-theme", "light");
});

test("returning from GitHub sign in restores project step and history.state across a real navigation", async ({
  page,
}) => {
  await stubGiscus(page);

  // 1. Load comments at #path/2/1, move to step 3, leave the page, return to ?giscus=...#path/2/1.
  await page.goto("./#path/2/1");
  await visibleOpenButton(page).click();
  await expect(page.frameLocator("iframe.giscus-frame").locator("#stub")).toHaveAttribute(
    "data-origin",
    /#path\/2\/1$/,
  );
  await page.getByRole("button", { name: /Match text consistently/ }).click();
  await expect(page).toHaveURL(/#path\/2\/3$/);
  await page.goto("about:blank");
  await page.goto("./?giscus=step-token#path/2/1");
  await expect(page).toHaveURL(/#path\/2\/3$/);
  expect(new URL(page.url()).searchParams.has("giscus")).toBe(false);
  const stub = page.frameLocator("iframe.giscus-frame").locator("#stub");
  await expect(stub).toHaveAttribute("data-term", "project/filter-a-list");
  await expect(stub).toHaveAttribute("data-session", "step-token");
  await expect(page.locator(".topic-feedback-thread")).toBeInViewport();
  expect(
    await page.evaluate(() => sessionStorage.getItem("js-info-atlas:giscus-return")),
  ).toBeNull();
  expect(await visibleFixLink(page).getAttribute("href")).not.toContain("step-token");

  // 2. Open map from project, load comments, leave the page, return to ?giscus=...#data-types.
  await page.goto("./#path/2/3");
  await page.getByRole("button", { name: "Show on map" }).click();
  await expect(page.getByRole("button", { name: "Back to Filter a list, step 3" })).toBeVisible();
  await visibleOpenButton(page).click();
  await expect(page.frameLocator("iframe.giscus-frame").locator("#stub")).toHaveAttribute(
    "data-term",
    "topic/data-types",
  );
  await page.goto("about:blank");
  await page.goto("./?giscus=state-token#data-types");
  await expect(page).toHaveURL(/#data-types$/);
  expect(new URL(page.url()).searchParams.has("giscus")).toBe(false);
  await expect(page.frameLocator("iframe.giscus-frame").locator("#stub")).toHaveAttribute(
    "data-term",
    "topic/data-types",
  );
  expect(await page.evaluate(() => history.state)).toEqual({ project: 1, projectStep: 2 });
  await expect(page.getByRole("button", { name: "Back to Filter a list, step 3" })).toBeVisible();
  expect(
    await page.evaluate(() => sessionStorage.getItem("js-info-atlas:giscus-return")),
  ).toBeNull();
});

test("leaving during sign-in load and pressing Back keeps the original view without the token", async ({
  page,
}) => {
  let releaseClient;
  await stubGiscus(page, {
    onClient: async route => {
      await new Promise(resolve => {
        releaseClient = resolve;
      });
      await route.fulfill({
        contentType: "application/javascript",
        headers: { "cache-control": "no-store" },
        body: clientStub,
      });
    },
  });

  await page.goto("./?giscus=secret-token#pair/5", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#workshop h2")).toHaveText("What exactly does await pause?");
  await expect.poll(() => Boolean(releaseClient)).toBe(true);
  await page.getByRole("button", { name: "Topic map" }).click();
  await expect(page).toHaveURL(/#async$/);

  await page.goBack({ waitUntil: "commit" });
  await expect(page).toHaveURL(/#pair\/5$/);
  expect(new URL(page.url()).searchParams.has("giscus")).toBe(false);
  await expect(page.locator("#workshop h2")).toHaveText("What exactly does await pause?");
  releaseClient();
});

test.describe("when the browser blocks storage", () => {
  // giscus needs storage: its script stops with this error.
  test.use({ allowedErrors: [/Blocked/] });

  test("shows an error and leaves the rest of the page working", async ({ page }) => {
    await stubGiscus(page);
    await page.addInitScript(() => {
      for (const name of ["localStorage", "sessionStorage"]) {
        Object.defineProperty(window, name, {
          get() {
            throw new Error("Blocked");
          },
        });
      }
    });
    await page.goto("./?giscus=secret-token#pair/5", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/#pair\/5$/);
    expect(new URL(page.url()).searchParams.has("giscus")).toBe(false);
    await expect(page.locator(".topic-feedback-error")).toContainText(/Could not load comments/);
    await expect(page.getByRole("button", { name: "Try again" })).toBeEnabled();
    await expect(page.getByRole("link", { name: /Suggest a fix/ })).toBeVisible();
  });
});

test("loading comments does not steal focus from someone typing elsewhere", async ({ page }) => {
  let releaseClient;
  await stubGiscus(page, {
    onClient: async route => {
      await new Promise(resolve => {
        releaseClient = resolve;
      });
      await route.fulfill({
        contentType: "application/javascript",
        headers: { "cache-control": "no-store" },
        body: clientStub,
      });
    },
  });

  await page.goto("./#pair/1");
  await visibleOpenButton(page).click();
  await expect.poll(() => Boolean(releaseClient)).toBe(true);
  const search = page.getByRole("searchbox");
  await search.focus();
  await expect(search).toBeFocused();
  releaseClient();
  await expect(page.frameLocator("iframe.giscus-frame").locator("#stub")).toHaveAttribute(
    "data-term",
    "pair/variables",
  );
  await expect(search).toBeFocused();
});

test.describe("when giscus.app fails to load", () => {
  test.use({ allowedErrors: [/giscus|ERR_FAILED|Failed to load|Load failed/i] });

  test("shows an error, drops any sign-in token, respects focus and lets the visitor try again", async ({
    page,
  }) => {
    let fail = true;
    let releaseFail;
    await stubGiscus(page, {
      onClient: async route => {
        if (fail) {
          if (releaseFail === "hold") {
            await new Promise(resolve => {
              releaseFail = resolve;
            });
          }
          return route.abort("failed");
        }
        return route.fulfill({
          contentType: "application/javascript",
          headers: { "cache-control": "no-store" },
          body: clientStub,
        });
      },
    });

    await page.goto("./?giscus=temp-token#typescript");
    await expect(page.locator(".topic-feedback-error")).toContainText(/Could not load comments/);
    await expect(page).toHaveURL(/#typescript$/);
    expect(new URL(page.url()).searchParams.has("giscus")).toBe(false);

    // Focus is not stolen on error when the visitor moved to the search box while loading.
    releaseFail = "hold";
    await page.getByRole("button", { name: "Try again" }).click();
    await expect.poll(() => typeof releaseFail === "function").toBe(true);
    const search = page.getByRole("searchbox");
    await search.focus();
    releaseFail();
    await expect(page.getByRole("button", { name: "Try again" })).toBeEnabled();
    await expect(search).toBeFocused();

    fail = false;
    await page.getByRole("button", { name: "Try again" }).click();
    await expect(page.frameLocator("iframe.giscus-frame").locator("#stub")).toHaveAttribute(
      "data-term",
      "typescript",
    );
  });
});

test("no sideways scrolling at 360px before or after opening comments", async ({ page }) => {
  await stubGiscus(page);
  await page.setViewportSize({ width: 360, height: 800 });
  for (const hash of ["#pair/5", "#path/2/3", "#async", "#typescript"]) {
    await page.goto(`./${hash}`);
    await expect(visibleOpenButton(page)).toBeVisible();
    const before = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(before, `${hash} before click`).toBe(0);

    await visibleOpenButton(page).click();
    await expect(page.locator("iframe.giscus-frame")).toBeVisible();
    const after = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(after, `${hash} after click`).toBe(0);
  }
});
