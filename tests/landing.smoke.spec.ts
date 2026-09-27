import { expect, test } from "@playwright/test";

test.setTimeout(600_000);

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";

const assertNoHorizontalOverflow = async (
  page: import("@playwright/test").Page,
) => {
  const dimensions = await page.evaluate(() => ({
    pageWidth: document.documentElement.scrollWidth,
    viewportWidth: window.innerWidth,
  }));

  expect(dimensions.pageWidth).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
};

test("landing page presents the simplified product story", async ({ page }) => {
  const runtimeErrors: string[] = [];
  page.on("pageerror", (error) => runtimeErrors.push(error.message));

  await page.setViewportSize({ width: 1294, height: 626 });
  await page.goto(baseUrl, { waitUntil: "networkidle" });

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /Inventory operations, from request to exact location\./,
    }),
  ).toBeVisible();
  await expect(
    page.getByText("YowSpare inventory operating system", { exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByText("One service in the Yowyob ecosystem", { exact: false }),
  ).toHaveCount(0);

  const exploreProduct = page.getByRole("link", {
    name: /Explore the product/,
  });
  await expect(exploreProduct).toHaveAttribute("href", "/demo#yowspare-demo");

  const ecosystem = page.locator(
    'section[aria-label="Connected Yowyob services"]',
  );
  await expect(ecosystem.getByAltText("KSM").first()).toBeVisible();
  await expect(ecosystem.getByAltText("Yowyob").first()).toBeVisible();
  await expect(ecosystem.getByAltText("YowSpare")).toHaveCount(0);
  await expect(ecosystem.getByAltText("KSM")).toHaveCount(2);
  await expect(ecosystem.getByAltText("Yowyob")).toHaveCount(2);
  expect(
    await ecosystem
      .locator(".ecosystem-marquee")
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("ecosystem-marquee");

  const flow = page.getByTestId("inventory-flow-3d");
  await flow.scrollIntoViewIfNeeded();
  await expect(flow).toBeVisible();
  for (const step of ["Request", "Approve", "Procure", "Receive", "Locate"]) {
    await expect(flow.getByText(step, { exact: true })).toBeVisible();
  }
  await expect(page.getByTestId("warehouse-hero-canvas")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "See the warehouse, not just the balance." }),
  ).toHaveCount(0);

  const primaryNavigation = page.locator("header").first().locator("nav").first();
  await expect(
    primaryNavigation.getByRole("link", { name: "Product", exact: true }),
  ).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "Solutions", exact: true })).toHaveCount(0);

  const languageOptions = await page
    .getByLabel("Language")
    .locator("option")
    .allTextContents();
  expect(languageOptions).toEqual(["🇬🇧 EN", "🇫🇷 FR"]);

  const navbarInsets = await page.evaluate(() => {
    const navbar = document.querySelector<HTMLElement>("[data-marketing-navbar]");
    const brand = document.querySelector<HTMLElement>("[data-navbar-brand]");
    const start = document.querySelector<HTMLElement>("[data-navbar-start]");
    if (!navbar || !brand || !start) return null;

    const navbarBounds = navbar.getBoundingClientRect();
    const brandBounds = brand.getBoundingClientRect();
    const startBounds = start.getBoundingClientRect();
    return {
      left: brandBounds.left - navbarBounds.left,
      right: navbarBounds.right - startBounds.right,
    };
  });
  expect(navbarInsets).not.toBeNull();
  expect(Math.abs(navbarInsets!.left - navbarInsets!.right)).toBeLessThanOrEqual(1);

  await assertNoHorizontalOverflow(page);
  await page.screenshot({
    path: "/tmp/yowspare-landing-desktop.png",
    fullPage: true,
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator("h1").scrollIntoViewIfNeeded();
  await expect(page.locator("h1")).toBeVisible();
  await assertNoHorizontalOverflow(page);
  await page.screenshot({
    path: "/tmp/yowspare-landing-mobile.png",
    fullPage: true,
  });

  expect(runtimeErrors).toEqual([]);
});

test("French landing copy fits the mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.getByLabel("Language").selectOption("fr");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /Les opérations de stock, de la demande à l'emplacement exact\./,
    }),
  ).toBeVisible();
  await assertNoHorizontalOverflow(page);
  await page.screenshot({
    path: "/tmp/yowspare-landing-mobile-fr.png",
  });
});
