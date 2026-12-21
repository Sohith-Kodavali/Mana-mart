import { test, expect } from "@playwright/test";
test("narrow phones and tablets keep content within the viewport", async ({
  page,
}, testInfo) => {
  for (const width of [320, 360, 600, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      `overflow at ${width}px`,
    ).toBe(true);
    const title = await page.locator("h1 em").boundingBox();
    expect(
      title!.x + title!.width,
      `headline clipped at ${width}px`,
    ).toBeLessThanOrEqual(width);
  }
  if (testInfo.project.name === "mobile") {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Toggle menu" }).click();
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Our oils" })
      .click();
    await expect(
      page.getByRole("button", { name: "Toggle menu" }),
    ).toHaveAttribute("aria-expanded", "false");
  }
});
