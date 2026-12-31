import { test, expect, openStep } from "./fixture.js";

const message = page => page.locator("#message");
const greet = page => page.getByRole("button", { name: "Greet", exact: true });
const cancel = page => page.getByRole("button", { name: "Cancel", exact: true });
const counter = page => page.getByRole("button", { name: /^Counter/ });
const currentTrace = page => page.locator(".trace li.now");

test("step 1 changes the page and can run again", async ({ page }) => {
  await openStep(page, 1);
  await page.getByRole("button", { name: "Run code" }).click();
  await expect(message(page)).toHaveText("Hello!");
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(message(page)).toHaveText("Ready");
});

for (const number of [2, 3, 4, 5]) {
  test(`step ${number} greets`, async ({ page }) => {
    await openStep(page, number);
    await greet(page).click();
    await expect(message(page)).toHaveText("Hello!");
    await expect(greet(page)).toBeEnabled();
    await expect(currentTrace(page)).toHaveText(await page.locator(".trace li").last().innerText());
  });
}

test("step 5 disables Greet while the counter keeps working", async ({ page }) => {
  await openStep(page, 5);
  await greet(page).click();
  await expect(message(page)).toHaveText("Waiting…");
  await expect(greet(page)).toBeDisabled();
  await counter(page).click();
  await expect(page.getByText("1 click worked during the wait. Not frozen!")).toBeVisible();
  await expect(message(page)).toHaveText("Hello!");
  await expect(
    page.getByText("1 click worked during the wait. The page never froze."),
  ).toBeVisible();
});

test("step 6 fails, recovers, then succeeds", async ({ page }) => {
  await openStep(page, 6);
  for (const result of ["Offline. Try again.", "Hello!"]) {
    await greet(page).click();
    await expect(greet(page)).toBeDisabled();
    await expect(message(page)).toHaveText(result);
    await expect(greet(page)).toBeEnabled();
  }
});

test("step 7 cancels, then greets with a new controller", async ({ page }) => {
  await openStep(page, 7);
  await expect(cancel(page)).toBeDisabled();
  await greet(page).click();
  await cancel(page).click();
  await expect(message(page)).toHaveText("Cancelled");
  await expect(cancel(page)).toBeDisabled();
  await greet(page).click();
  await expect(message(page)).toHaveText("Hello!");
});

test("step 8 streams words and keeps them when cancelled", async ({ page }) => {
  await openStep(page, 8);
  await greet(page).click();
  await expect(message(page)).toHaveText(/^Hello!/);
  await cancel(page).click();
  await expect(message(page)).toHaveText(/^Hello!.*\(cancelled\)$/);
  await greet(page).click();
  await expect(message(page)).toHaveText("Hello! Nice to meet you.");
});

test("Reset discards a greeting in progress", async ({ page }) => {
  await openStep(page, 8);
  await greet(page).click();
  await expect(message(page)).toHaveText(/^Hello!/);
  await page.getByRole("button", { name: "Reset example" }).click();
  // Long enough for the next word to have arrived.
  await page.waitForTimeout(900);
  await expect(message(page)).toHaveText("Ready");
});

test("the code shown is the code that runs, without the diagram calls", async ({ page }) => {
  for (let number = 1; number <= 8; number++) {
    await openStep(page, number);
    const source = await page.locator(".source").evaluate(el => el.textContent);
    expect(source).toContain('document.querySelector("#message")');
    expect(source).not.toContain("trace(");
  }
});

test("step 5 has a folded TypeScript exercise that leaves the example running", async ({
  page,
}) => {
  await openStep(page, 5);
  const exercise = page.locator("#workshop .typescript");
  const code = exercise.locator("pre").first();
  await expect(code).toBeHidden();
  await greet(page).click();
  await exercise.locator("summary").first().press("Enter");
  await expect(code).toBeVisible();

  const error = exercise.getByText("Property 'toUpperCase' does not exist");
  await expect(error).toBeHidden();
  await exercise.getByText("Show answer").press("Enter");
  await expect(error).toBeVisible();
  await expect(message(page)).toHaveText("Hello!");

  // The link opens exactly the code on the page. The Playground itself is not contacted.
  const link = exercise.getByRole("link", { name: "Try it in the TypeScript Playground" });
  const url = new URL(await link.getAttribute("href"));
  expect(url.origin + url.pathname).toBe("https://www.typescriptlang.org/play/");
  expect(decodeURIComponent(url.hash.replace("#src=", ""))).toBe(await code.textContent());

  await openStep(page, 4);
  await expect(exercise).toHaveCount(0);
});

test("Next walks through every step, into the project and back", async ({ page }) => {
  await openStep(page, 1);
  for (let number = 2; number <= 8; number++) {
    await page.getByRole("button", { name: "Next step" }).click();
    await expect(page.getByText(`Step ${number} of 8`)).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`#pair/${number}$`));
  }
  await page.getByRole("button", { name: "Next: Fetch data project" }).click();
  await expect(page).toHaveURL(/#path\/1\/1$/);
  await page.getByRole("button", { name: "Back to Learn together" }).click();
  await expect(page.getByText("Step 8 of 8")).toBeVisible();
});
