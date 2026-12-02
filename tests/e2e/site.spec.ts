import { expect, test } from "@playwright/test";

test("homepage loads with institutional branding and visible parody notice", async ({
  page,
}) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Your future starts here",
  );
  await expect(
    page.getByRole("link", { name: /SIBAU Unfiltered, homepage/ }),
  ).toBeVisible();
  await expect(
    page.getByText(/Institute of Bills & Assignments/),
  ).toBeVisible();
  await expect(
    page
      .getByRole("banner")
      .getByText("Excellence in Education. Bankruptcy in Practice."),
  ).toBeVisible();
  await expect(page.getByRole("note")).toContainText(
    "Unofficial student parody",
  );
});

test("homepage contains labelled fictional notices and statistics", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Latest announcements" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Department of Questionable Statistics",
    }),
  ).toBeVisible();
  await expect(
    page.getByText(/All figures below are fictional satire/),
  ).toBeVisible();
  await expect(
    page.getByText(/No products can be purchased yet/),
  ).toBeVisible();
});

test("authorized campus photographs load and link to official sources", async ({
  page,
}) => {
  await page.goto("/");
  const hero = page.getByRole("img", {
    name: /Sukkur IBA University campus building/,
  });
  await expect(hero).toBeVisible();
  await expect
    .poll(() => hero.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  await expect(
    page.getByRole("link", {
      name: /Campus photograph: Sukkur IBA University/,
    }),
  ).toHaveAttribute(
    "href",
    "https://www.iba-suk.edu.pk/Content/assets/img/building-1.jpg",
  );

  const library = page.getByRole("img", {
    name: /Students studying in the Sukkur IBA University library/,
  });
  await library.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      library.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  await expect(
    page.getByRole("link", {
      name: /Photograph: Sukkur IBA University gallery/,
    }),
  ).toHaveAttribute(
    "href",
    "https://www.iba-suk.edu.pk/Content/assets/img/gallery/6-6.jpg",
  );
});

test("desktop dropdown opens with keyboard and leads to About", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const menu = page.getByRole("navigation", { name: "Main navigation" });
  const university = menu.locator("summary", { hasText: "University" });
  await university.focus();
  await page.keyboard.press("Enter");
  await expect(
    menu.getByRole("link", { name: "About SIBAU Unfiltered" }),
  ).toBeVisible();
  await menu.getByRole("link", { name: "About SIBAU Unfiltered" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(
    page.getByRole("heading", { name: /An education in the quiet part/ }),
  ).toBeVisible();
});

test("mobile menu opens with keyboard and routes to honest preview", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(nav).toBeHidden();
  await page.locator(".mobile-nav > summary").focus();
  await page.keyboard.press("Enter");
  await expect(nav).toBeVisible();
  await nav.getByRole("link", { name: "Survival Store" }).click();
  await expect(page).toHaveURL(/\/store$/);
  await expect(
    page.getByText("Planned feature · Not implemented"),
  ).toBeVisible();
});

test("required routes resolve and future modules are explicit previews", async ({
  page,
}) => {
  for (const route of [
    "/admissions",
    "/academics",
    "/financial-damage",
    "/roast",
    "/store",
    "/cart",
    "/login",
    "/register",
    "/cms",
  ]) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(
      page.getByText("Planned feature · Not implemented"),
      route,
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Return to homepage/ }),
      route,
    ).toHaveAttribute("href", "/");
  }
  const about = await page.goto("/about");
  expect(about?.status()).toBe(200);
});

test("all internal homepage links resolve to real routes or anchors", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const hrefs = await page
    .locator('a[href^="/"]')
    .evaluateAll((links) => [
      ...new Set(links.map((link) => link.getAttribute("href") || "")),
    ]);
  for (const href of hrefs) {
    if (href.includes("#")) {
      const [path, anchor] = href.split("#");
      if (path === "/" && anchor) {
        expect(await page.locator(`#${anchor}`).count(), href).toBe(1);
      }
    } else {
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
    }
  }
});

for (const width of [375, 768, 1024, 1440]) {
  test(`homepage has no horizontal overflow at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("note")).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);
  });
}

test("health endpoint remains availability-only", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({
    status: "ok",
    application: "sibau-unfiltered",
  });
});

test("homepage emits no unexpected browser errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await expect(page.getByRole("main")).toBeVisible();
  expect(errors).toEqual([]);
});
