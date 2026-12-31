import { test, expect } from "./fixture.js";

const heading = page =>
  page.locator("#workshop h2, #project h2, #detail h2, #next h2").filter({ visible: true });

test("tabs follow the order in the guide", async ({ page }) => {
  await page.goto("./");
  const tabs = page.getByRole("navigation").getByRole("button");
  await expect(tabs).toHaveText(["Learn together", "Project paths", "Topic map", "TypeScript"]);
  await tabs.nth(1).click();
  await expect(heading(page)).toHaveText("Show a name from an API");
  await tabs.nth(2).click();
  await expect(heading(page)).toHaveText("Promises, async/await");
  await tabs.nth(3).click();
  await expect(heading(page)).toHaveText("Next: TypeScript");
  await expect(page).toHaveURL(/#typescript$/);
  await tabs.nth(0).click();
  await expect(heading(page)).toHaveText("How does JavaScript change a page?");
});

for (const [link, title] of [
  ["#pair/5", "What exactly does await pause?"],
  ["#path/2/3", "Filter a list as you type"],
  ["#async", "Promises, async/await"],
  ["#typescript", "Next: TypeScript"],
  ["#pair/99", "How does JavaScript change a page?"],
  ["#nonsense", "How does JavaScript change a page?"],
]) {
  test(`the link ${link} opens "${title}"`, async ({ page }) => {
    await page.goto(`./${link}`);
    await expect(heading(page)).toHaveText(title);
  });
}

test("changing the link moves an open page", async ({ page }) => {
  await page.goto("./#pair/2");
  await page.evaluate(() => {
    location.hash = "#path/3/1";
  });
  await expect(heading(page)).toHaveText("Restore a draft after a reload");
});

test("project steps highlight their lines and link to the map", async ({ page }) => {
  await page.goto("./#path/1/1");
  await page.getByRole("button", { name: /Read the response body/ }).click();
  await expect(page.locator(".code .active")).toHaveText(/const user = await res\.json\(\);/);
  await page.getByRole("button", { name: "Show on map" }).click();
  await expect(heading(page)).toHaveText("Data types");
});

test("the map leads back to the project step it was opened from", async ({ page }) => {
  await page.goto("./#path/2/3");
  const showOnMap = page.getByRole("button", { name: "Show on map" });
  const back = page.getByRole("button", { name: "Back to Filter a list, step 3" });
  await showOnMap.click();
  await page.locator("[data-node]").first().click();
  await back.click();
  await expect(page).toHaveURL(/#path\/2\/3$/);
  await expect(showOnMap).toBeFocused();

  // Opened from its tab, the map has nothing to go back to.
  await page.getByRole("button", { name: "Topic map" }).click();
  await expect(heading(page)).toBeVisible();
  await expect(back).toBeHidden();
});

for (const width of [1600, 1400, 1280, 1200, 1160, 1010, 390]) {
  test(`the way back is in view without moving the tabs at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("./#path/5/4");
    const barHeight = () => page.locator(".viewbar").evaluate(bar => bar.offsetHeight);
    const before = await barHeight();
    await page.getByRole("button", { name: "Show on map" }).click();
    const back = page.getByRole("button", { name: "Back to Custom element, step 4" });
    await expect(back).toHaveCount(1);
    await expect(back).toBeInViewport({ ratio: 1 });
    expect(await barHeight()).toBe(before);
    const search = await page.locator(".lookup").boundingBox();
    expect(search.width).toBeGreaterThan(120);
  });
}

test("the browser's Back button returns to the previous view", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Project paths" }).click();
  await page.getByRole("button", { name: /Read the response body/ }).click();
  await page.getByRole("button", { name: "Show on map" }).click();
  await expect(heading(page)).toHaveText("Data types");
  await page.goBack();
  await expect(page).toHaveURL(/#path\/1\/4$/);
  await expect(heading(page)).toHaveText("Show a name from an API");
  await page.goBack();
  await expect(heading(page)).toHaveText("How does JavaScript change a page?");
  await page.goForward();
  await expect(heading(page)).toHaveText("Show a name from an API");
});

test("every topic opens on the map", async ({ page }) => {
  await page.goto("./#async");
  const topics = page.locator("[data-node]");
  await expect(topics).toHaveCount(27);
  for (const topic of await topics.all()) {
    await topic.click();
    await expect(topic).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#detail .lessons li").first()).toBeVisible();
  }
});

test("exercises expand under their lesson", async ({ page }) => {
  await page.goto("./#async");
  const toggle = page.locator(".tasktoggle").first();
  const list = page.locator(".tasklist").first();
  await expect(list).toBeHidden();
  await toggle.click();
  await expect(list).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
});

test("search finds lessons, suggests a step and clears", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("#workshop h2")).toBeVisible();
  await page.keyboard.press("/");
  const search = page.getByRole("searchbox");
  await expect(search).toBeFocused();
  await search.fill("abort");
  await expect(page.locator(".result").first()).toContainText(/abort/i);
  await expect(
    page.getByRole("button", { name: "Try Abort signals + Cancel button" }),
  ).toBeVisible();
  await search.fill("zzzz");
  await expect(page.getByText("0 results", { exact: true }).first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(search).toHaveValue("");
  await expect(page.locator("#workshop h2")).toBeVisible();
});
