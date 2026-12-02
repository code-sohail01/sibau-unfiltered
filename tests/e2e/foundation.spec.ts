import { expect, test } from "@playwright/test";

test("homepage loads with branding and visible parody notice", async ({
  page,
}) => {
  const response = await page.goto("/");

  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { name: "SIBAU Unfiltered" }),
  ).toBeVisible();
  await expect(
    page.getByText("Institute of Bills & Assignments"),
  ).toBeVisible();
  await expect(
    page.getByText("Excellence in Education. Bankruptcy in Practice."),
  ).toBeVisible();
  await expect(page.getByRole("note")).toContainText(
    "Unofficial student parody",
  );
});

test("health endpoint is accessible without service credentials", async ({
  request,
}) => {
  const response = await request.get("/api/health");

  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({
    status: "ok",
    application: "sibau-unfiltered",
  });
});

test("foundation content renders within a mobile viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "SIBAU Unfiltered" }),
  ).toBeVisible();
  await expect(page.getByRole("note")).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(overflow).toBe(false);
});

test("homepage has no uncaught browser or console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/");
  await expect(page.getByRole("main")).toBeVisible();
  expect(errors).toEqual([]);
});
