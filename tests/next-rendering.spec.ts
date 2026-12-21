import { test, expect } from "@playwright/test";

test("store content and metadata are available without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await expect(page).toHaveTitle("Mana Mart — Goodness, in its simplest form");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Nature did",
  );
  await expect(page.locator(".product-card")).toHaveCount(4);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /Thoughtfully pressed oils/,
  );
  await context.close();
});

test("pre-existing carts and orders hydrate without errors or data loss", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.addInitScript(() => {
    if (localStorage.getItem("migration-fixture")) return;
    const item = { id: "sesame", size: 1, qty: 2, plan: false };
    localStorage.setItem("oil-cart", JSON.stringify([item]));
    localStorage.setItem(
      "oil-orders",
      JSON.stringify([
        {
          id: "DEMO-EXISTING",
          date: "2026-12-01T10:00:00.000Z",
          total: 1198,
          items: [item],
          name: "Existing Customer",
        },
      ]),
    );
    localStorage.setItem("migration-fixture", "ready");
  });
  await page.goto("/");
  await expect(page.locator(".hero-image img")).toHaveJSProperty(
    "complete",
    true,
  );
  await expect
    .poll(() =>
      page
        .locator(".hero-image img")
        .evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  await page
    .getByRole("button", { name: "Open shopping bag, 2 items" })
    .click();
  await expect(page.getByRole("dialog")).toContainText("Sesame oil");
  await expect(page.getByRole("dialog").locator(".total")).toContainText(
    "₹1,198",
  );
  await page.keyboard.press("Escape");
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Open shopping bag, 2 items" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "View demo order history" }).click();
  await expect(page.getByRole("dialog")).toContainText("DEMO-EXISTING");
  expect(errors).toEqual([]);
});
