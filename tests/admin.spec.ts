import { test, expect } from "@playwright/test";

test("admin preview requires the password, retains its session and signs out", async ({
  page,
  context,
}, testInfo) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login$/);
  await expect(
    page.getByRole("heading", { name: "Your store overview." }),
  ).not.toBeVisible();
  await page.getByLabel("Admin password").fill("wrong");
  await page.getByRole("button", { name: "Open dashboard" }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText(
    "Incorrect password",
  );
  await page.getByLabel("Admin password").fill("2026");
  await page.getByRole("button", { name: "Open dashboard" }).click();
  await expect(page).toHaveURL(/\/admin$/);
  await expect(
    page.getByRole("heading", { name: "Your store overview." }),
  ).toBeVisible();
  await page.getByRole("navigation", { name: "Admin navigation" }).getByRole("link", { name: "Orders" }).click();
  await expect(page).toHaveURL(/\/admin\/orders$/);
  await expect(page.getByRole("heading", { name: "Orders", exact: true })).toBeVisible();
  await expect(page.getByText("Orders will appear here")).toBeVisible();
  await page.getByRole("navigation", { name: "Admin navigation" }).getByRole("link", { name: "Customers" }).click();
  await expect(page).toHaveURL(/\/admin\/customers$/);
  await expect(page.getByRole("heading", { name: "Customer details" })).toBeVisible();
  await page.getByRole("navigation", { name: "Admin navigation" }).getByRole("link", { name: "Products" }).click();
  await expect(page.getByRole("heading", { name: "Product catalogue" })).toBeVisible();
  await page.getByRole("navigation", { name: "Admin navigation" }).getByRole("link", { name: "Inventory" }).click();
  await expect(page.getByRole("heading", { name: "Bottle inventory" })).toBeVisible();
  await page.getByRole("navigation", { name: "Admin navigation" }).getByRole("link", { name: "Monthly plans" }).click();
  await expect(page.getByRole("heading", { name: "Customer plans" })).toBeVisible();
  await page.getByRole("navigation", { name: "Admin navigation" }).getByRole("link", { name: "Analytics" }).click();
  await expect(page.getByRole("heading", { name: "Analytics", exact: true })).toBeVisible();
  await page.getByRole("navigation", { name: "Admin navigation" }).getByRole("link", { name: "Website content" }).click();
  await expect(page.getByRole("heading", { name: "Website content" })).toBeVisible();
  await page.getByRole("navigation", { name: "Admin navigation" }).getByRole("link", { name: "Overview" }).click();
  const session = (await context.cookies()).find(
    (cookie) => cookie.name === "mana-admin-preview",
  );
  expect(session?.httpOnly).toBe(true);
  expect(session?.secure).toBe(true);
  expect(session?.sameSite).toBe("Strict");
  expect(session?.value).not.toBe("2026");
  const headers = await page.request.get("/admin");
  expect(headers.headers()["cache-control"]).toContain("no-store");
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Your store overview." }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  if (testInfo.project.name === "mobile") {
    const navigation = await page
      .getByRole("navigation", { name: "Admin navigation" })
      .boundingBox();
    const heading = await page
      .getByRole("heading", { name: "Your store overview." })
      .boundingBox();
    expect(navigation!.y + navigation!.height).toBeLessThan(heading!.y);
  }
  await page.screenshot({
    path: `screenshots/${testInfo.project.name}-admin.png`,
    fullPage: true,
  });
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/admin\/login$/);
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login$/);
});

test("packing staff use a separate workspace without admin pages", async ({ page, context }) => {
  await page.goto("/packing");
  await expect(page).toHaveURL(/\/packing\/login$/);
  await page.getByLabel("Packing password").fill("pack2026");
  await page.getByRole("button", { name: "Open dashboard" }).click();
  await expect(page).toHaveURL(/\/packing$/);
  await expect(page.getByRole("heading", { name: "Packing queue" })).toBeVisible();
  const navigation = page.getByRole("navigation", { name: "Packing navigation" });
  await expect(navigation.getByRole("link", { name: "Stock view" })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Customers" })).toHaveCount(0);
  await expect(navigation.getByRole("link", { name: "Analytics" })).toHaveCount(0);
  await page.getByRole("button", { name: "Mark packed" }).first().click();
  await expect(page.getByRole("button", { name: "Packed", exact: true })).toHaveCount(1);
  await page.getByRole("button", { name: "Reset demo" }).click();
  await expect(page.getByRole("button", { name: "Mark packed" })).toHaveCount(2);
  await navigation.getByRole("link", { name: "Stock view" }).click();
  await expect(page.getByRole("heading", { name: "Stock view" })).toBeVisible();
  await page.goto("/admin/customers");
  await expect(page).toHaveURL(/\/admin\/login$/);
  expect((await context.cookies()).some(cookie => cookie.name === "mana-packing-preview")).toBe(true);
});

test("a forged admin cookie does not open the dashboard", async ({
  context,
  page,
}) => {
  await context.addCookies([
    {
      name: "mana-admin-preview",
      value: "forged-session",
      url: "http://127.0.0.1:5173/admin",
    },
  ]);
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login$/);
});
