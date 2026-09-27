import { expect, test } from "@playwright/test";

test.setTimeout(600_000);

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";

const routes = [
  { path: "/demo", screenshot: "demo", removed: [] },
  { path: "/pricing", removed: ["Commercial process"] },
  {
    path: "/about",
    screenshot: "about",
    removed: ["Designed for operational realities across markets"],
  },
  { path: "/careers", removed: ["A focused, respectful hiring process"] },
  {
    path: "/contact",
    removed: [
      "What happens next",
      "Operating timezone",
      "Response expectations",
      "Market scope",
    ],
  },
  { path: "/help", removed: ["Common workflows", "Clear search"] },
  {
    path: "/terms",
    screenshot: "terms",
    removed: ["Effective date", "Document version", "Governing framework"],
  },
  {
    path: "/privacy",
    removed: [
      "Last updated",
      "Document version",
      "Product scope",
      "Related documents",
      "Privacy questions and requests",
    ],
  },
  {
    path: "/cookies",
    removed: [
      "Last updated",
      "Document version",
      "Product scope",
      "Related documents",
      "Cookies and privacy questions",
    ],
  },
  {
    path: "/security",
    screenshot: "security",
    removed: [
      "Security posture",
      "Implemented controls",
      "Evidence before assurance claims",
    ],
  },
] as const;

const assertNoHorizontalOverflow = async (
  page: import("@playwright/test").Page,
) => {
  const dimensions = await page.evaluate(() => ({
    pageWidth: document.documentElement.scrollWidth,
    viewportWidth: window.innerWidth,
  }));

  expect(dimensions.pageWidth).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
};

const assertHeadingHierarchy = async (
  page: import("@playwright/test").Page,
) => {
  const levels = await page
    .locator("main h1, main h2, main h3, main h4, main h5, main h6")
    .evaluateAll((headings) =>
      headings.map((heading) => Number(heading.tagName.slice(1))),
    );

  expect(levels[0]).toBe(1);
  for (let index = 1; index < levels.length; index += 1) {
    expect(
      levels[index],
      `Heading level jumped from h${levels[index - 1]} to h${levels[index]}`,
    ).toBeLessThanOrEqual(levels[index - 1] + 1);
  }
};

const assertActiveContextLinkIsFullyVisible = async (
  page: import("@playwright/test").Page,
) => {
  const activeLink = page.locator(
    '[data-contextual-navigation] [aria-current="page"]',
  );
  if ((await activeLink.count()) === 0) return;

  const navigation = page.locator("[data-contextual-navigation]");

  await expect
    .poll(async () => {
      const [bounds, navigationBounds] = await Promise.all([
        activeLink.boundingBox(),
        navigation.boundingBox(),
      ]);
      return Boolean(
        bounds &&
          navigationBounds &&
          bounds.x >= navigationBounds.x - 1 &&
          bounds.x + bounds.width <=
            navigationBounds.x + navigationBounds.width + 1,
      );
    })
    .toBe(true);
};

for (const route of routes) {
  test(`${route.path} renders cleanly on desktop and mobile`, async ({ page }) => {
    const runtimeErrors: string[] = [];
    page.on("pageerror", (error) => runtimeErrors.push(error.message));

    await page.setViewportSize({ width: 1294, height: 626 });
    await page.goto(`${baseUrl}${route.path}`, { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.locator("h1").first()).not.toHaveText("");
    await assertHeadingHierarchy(page);
    await assertNoHorizontalOverflow(page);
    await assertActiveContextLinkIsFullyVisible(page);

    for (const removedText of route.removed) {
      await expect(
        page.locator("main").getByText(removedText, { exact: false }),
      ).toHaveCount(0);
    }

    if ("screenshot" in route) {
      await page.screenshot({
        path: `/tmp/yowspare-${route.screenshot}-desktop.png`,
      });
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator("h1").first()).toBeVisible();
    await assertNoHorizontalOverflow(page);
    await assertActiveContextLinkIsFullyVisible(page);

    if ("screenshot" in route) {
      await page.screenshot({
        path: `/tmp/yowspare-${route.screenshot}-mobile.png`,
      });
    }

    expect(runtimeErrors).toEqual([]);
  });
}

test("demo page contains only its title and the bundled product video", async ({
  page,
  request,
}) => {
  await page.goto(`${baseUrl}/demo`, { waitUntil: "domcontentloaded" });

  await expect(
    page.getByRole("heading", { level: 1, name: "Discover YowSpare" }),
  ).toBeVisible();
  await expect(page.locator("main h2, main p, main img")).toHaveCount(0);

  const video = page.locator("main video");
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute("controls", "");
  const source = await video.locator("source").getAttribute("src");
  expect(source).toBeTruthy();
  expect(source).toContain("/videos/yowspare-demo.webm");

  const videoResponse = await request.get(new URL(source!, page.url()).toString());
  expect(videoResponse.ok()).toBe(true);
});

test("product links return to the landing page and solutions is suppressed", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1294, height: 626 });
  await page.goto(`${baseUrl}/about`, { waitUntil: "domcontentloaded" });

  const productLink = page
    .locator("header")
    .first()
    .locator("nav")
    .first()
    .getByRole("link", { name: "Product", exact: true });
  await expect(productLink).toHaveAttribute("href", "/");
  await Promise.all([
    page.waitForURL((url) => url.pathname === "/"),
    productLink.click(),
  ]);

  await page.goto(`${baseUrl}/product`, { waitUntil: "domcontentloaded" });
  expect(new URL(page.url()).pathname).toBe("/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /Inventory operations, from request to exact location\./,
    }),
  ).toBeVisible();

  const solutionsResponse = await page.goto(`${baseUrl}/solutions`, {
    waitUntil: "domcontentloaded",
  });
  expect(solutionsResponse?.status()).toBe(404);
});
