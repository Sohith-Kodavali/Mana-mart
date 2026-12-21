import { test, expect } from "@playwright/test";

test("store renders without overflow, and cart survives a refresh", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Nature did",
  );
  await expect(page.locator(".hero-image img")).toHaveJSProperty(
    "complete",
    true,
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: `screenshots/${testInfo.project.name}-home.png`,
    fullPage: true,
  });
  await page.getByLabel("Groundnut oil bottle size").selectOption("2");
  await page
    .locator(".product-card")
    .first()
    .getByRole("button", { name: "Add to bag" })
    .click();
  await page.reload();
  await page
    .getByRole("button", { name: "Open shopping bag, 1 items" })
    .click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("2000 ml");
  await expect(dialog.locator(".total")).toContainText("₹958");
  await dialog.getByRole("button", { name: "Increase Groundnut oil" }).click();
  await expect(dialog.locator(".total")).toContainText("₹1,796");
  await expect(dialog).toContainText("Complimentary delivery is yours");
  await dialog.getByRole("button", { name: "Decrease Groundnut oil" }).click();
  await expect(dialog.locator(".total")).toContainText("₹958");
  await page.screenshot({
    path: `screenshots/${testInfo.project.name}-cart.png`,
    fullPage: true,
  });
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  expect(errors).toEqual([]);
});

test("demo checkout validates delivery and saves an order that can be reordered", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  await page
    .locator(".product-card")
    .first()
    .getByRole("button", { name: "Add to bag" })
    .click();
  await page
    .getByRole("button", { name: "Open shopping bag, 1 items" })
    .click();
  await page.getByRole("button", { name: "Continue to checkout" }).click();
  await page.getByLabel("Full name").fill("Demo Customer");
  await page.getByLabel("Mobile number").fill("9876543210");
  await page.getByLabel("House / flat and street").fill("12 Sample Street");
  await page.getByLabel("City / town").fill("Hyderabad");
  await page.getByLabel("Pincode").fill("110001");
  await page.getByRole("button", { name: /Place demo order/ }).click();
  await expect(page.getByRole("dialog").getByRole("alert")).toContainText(
    "Andhra Pradesh and Telangana",
  );
  await page.getByLabel("Pincode").fill("500001");
  await page.screenshot({
    path: `screenshots/${testInfo.project.name}-checkout.png`,
    fullPage: true,
  });
  await page.getByRole("button", { name: /Place demo order/ }).click();
  await expect(page.getByRole("heading", { name: /Thank you/ })).toBeVisible();
  await expect(page.getByRole("dialog")).toContainText(
    "No payment was collected",
  );
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "View demo order history" })
    .click();
  await expect(page.getByRole("dialog")).toContainText("Demo confirmed");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.reload();
  await page.getByRole("button", { name: "View demo order history" }).click();
  await expect(page.getByRole("dialog")).toContainText("₹509");
  await page.getByRole("button", { name: "Buy again" }).click();
  await expect(page.getByRole("dialog")).toContainText("Groundnut oil");
  await page.getByRole("button", { name: "Remove Groundnut oil" }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "A little goodness belongs here",
  );
});

test("monthly plan has correct pricing and requires explicit demo consent", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Build your monthly ritual" }).click();
  const dialog = page.getByRole("dialog");
  await expect(
    dialog.getByRole("radio", { name: /Every month/ }),
  ).toBeChecked();
  await expect(dialog).toContainText("₹427");
  await dialog.getByRole("button", { name: "Add to bag" }).click();
  await dialog.getByRole("button", { name: "Close dialog" }).click();
  await page
    .getByRole("button", { name: "Open shopping bag, 1 items" })
    .click();
  await expect(dialog).toContainText("Every month · save 5%");
  await expect(dialog.locator(".total")).toContainText("₹487");
  await dialog.getByRole("button", { name: "Continue to checkout" }).click();
  await expect(dialog.getByRole("checkbox")).toHaveAttribute("required", "");
  await page.getByLabel("Full name").fill("Plan Customer");
  await page.getByLabel("Mobile number").fill("9876543210");
  await page.getByLabel("House / flat and street").fill("12 Sample Street");
  await page.getByLabel("City / town").fill("Vijayawada");
  await page.getByLabel("Pincode").fill("520001");
  await page.getByRole("button", { name: /Place demo order/ }).click();
  await expect(dialog.getByRole("checkbox")).not.toBeChecked();
  await expect(
    page.getByRole("heading", { name: /Goodness, on its way/ }),
  ).toBeVisible();
  await dialog.getByRole("checkbox").check();
  await page.getByRole("button", { name: /Place demo order/ }).click();
  await expect(page.getByRole("heading", { name: /Thank you/ })).toBeVisible();
});
