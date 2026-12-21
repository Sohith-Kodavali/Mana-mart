import { test, expect } from "@playwright/test";

test("content studio loads separately and requires a Sanity account", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/studio");
  await expect(
    page
      .getByText(
        /Choose login provider|Choose a login provider|Sign in to Sanity|Log in to Sanity|Sign in with|Continue with/,
      )
      .first(),
  ).toBeVisible({ timeout: 30000 });
  await expect(page.locator(".hero")).toHaveCount(0);
  await expect(page.locator(".admin-sidebar")).toHaveCount(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: `screenshots/${testInfo.project.name}-studio-login.png`,
    fullPage: true,
  });
  expect(errors).toEqual([]);
});

test("anonymous visitors cannot activate or stream private drafts", async ({
  request,
}) => {
  const stream = await request.get("/api/draft-mode/live");
  expect(stream.status()).toBe(401);
  const enable = await request.get("/api/draft-mode/enable", {
    maxRedirects: 0,
  });
  expect([400, 401, 403, 503]).toContain(enable.status());
  expect(enable.headers()["set-cookie"] || "").not.toContain(
    "__prerender_bypass",
  );
});
