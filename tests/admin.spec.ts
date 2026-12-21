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
  await expect(
    page.getByRole("heading", { name: "Product catalogue" }),
  ).toBeVisible();
  await expect(page.getByText("Your story, in motion.")).toBeVisible();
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
