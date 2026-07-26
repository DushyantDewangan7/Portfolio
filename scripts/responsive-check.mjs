import { chromium } from "@playwright/test";

const url = process.env.PORTFOLIO_URL ?? "http://127.0.0.1:3000";
const routes = ["/", "/about", "/work", "/contact", "/work/high-on-revenue"];
const viewports = [
  { width: 320, height: 568 },
  { width: 375, height: 667 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];
const homeScenes = [
  ["hero", 0.1],
  ["about", 0.32],
  ["stack", 0.54],
  ["projects", 0.76],
  ["contact", 0.96],
];

function collectLayout() {
  const activeOverlay = [...document.querySelectorAll(".scene-overlay")].find(
    (element) => getComputedStyle(element).visibility !== "hidden",
  );
  const navBrand = document.querySelector(".main-nav__brand")?.getBoundingClientRect();
  const navLinks = document.querySelector(".main-nav__links")?.getBoundingClientRect();
  const nav = document.querySelector(".main-nav__inner")?.getBoundingClientRect();
  const activeContent = activeOverlay?.querySelector(".overlay-content");
  const activeContentRect = activeContent?.getBoundingClientRect();
  const activeProjectGrid = activeOverlay?.querySelector(".projects-grid");
  const projectCardRects = activeProjectGrid
    ? [...activeProjectGrid.querySelectorAll(".project-card")].map((element) =>
        element.getBoundingClientRect(),
      )
    : [];
  const mobileProjectsNotStacked =
    window.innerWidth <= 768 &&
    projectCardRects.some((rect, index) => {
      if (index === 0) return false;
      const previous = projectCardRects[index - 1];

      return (
        rect.top <= previous.bottom ||
        Math.abs(rect.left - projectCardRects[0].left) > 1 ||
        Math.abs(rect.width - projectCardRects[0].width) > 1
      );
    });
  const overflowingElements = [...document.querySelectorAll("body *")]
    .filter((element) => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();

      if (style.visibility === "hidden" || style.display === "none") return false;
      if (
        String(element.className).includes("mix-blend-difference") &&
        style.position === "fixed"
      ) {
        return false;
      }
      if (element.closest(".scene-overlay") && !element.closest(".scene-overlay")?.isSameNode(activeOverlay)) {
        return false;
      }
      if (element.closest(".projects-grid") && !element.matches(".projects-grid")) return false;

      return rect.left < -1 || rect.right > window.innerWidth + 1;
    })
    .slice(0, 6)
    .map((element) => ({
      element: element.tagName.toLowerCase(),
      className: String(element.className).slice(0, 100),
      left: Math.round(element.getBoundingClientRect().left),
      right: Math.round(element.getBoundingClientRect().right),
    }));

  return {
    activeContentClipped: Boolean(
      activeContentRect &&
        (activeContentRect.top < -1 || activeContentRect.bottom > window.innerHeight + 1),
    ),
    documentOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    mobileProjectsNotStacked,
    navCollision: Boolean(navBrand && navLinks && navBrand.right > navLinks.left),
    navOverlayCollision: Boolean(
      nav && activeContentRect && nav.bottom > activeContentRect.top + 1,
    ),
    overflowingElements,
  };
}

const browser = await chromium.launch();
const failures = [];

for (const viewport of viewports) {
  const page = await browser.newPage({ viewport });

  page.on("pageerror", (error) => failures.push(`${viewport.width}px page error: ${error.message}`));

  for (const route of routes) {
    const response = await page.goto(`${url}${route}`, { waitUntil: "domcontentloaded" });
    if (!response?.ok()) {
      failures.push(`${viewport.width}px ${route}: HTTP ${response?.status() ?? "no response"}`);
      continue;
    }
    await page.waitForSelector('nav[aria-label="Primary"]');
    await page.evaluate(() => document.fonts.ready);
    const layout = await page.evaluate(collectLayout);

    if (
      layout.activeContentClipped ||
      layout.documentOverflow ||
      layout.mobileProjectsNotStacked ||
      layout.navCollision ||
      layout.navOverlayCollision ||
      layout.overflowingElements.length
    ) {
      failures.push(`${viewport.width}px ${route}: ${JSON.stringify(layout)}`);
    }
  }

  if (viewport.width <= 768) {
    const response = await page.goto(url, { waitUntil: "domcontentloaded" });
    if (!response?.ok()) {
      failures.push(`${viewport.width}px home scenes: HTTP ${response?.status() ?? "no response"}`);
      await page.close();
      continue;
    }
    await page.waitForSelector(".scene-overlay");
    await page.evaluate(() => document.fonts.ready);

    for (const [scene, progress] of homeScenes) {
      await page.evaluate((position) => window.scrollTo(0, 5200 * position), progress);
      await page.waitForTimeout(300);
      const layout = await page.evaluate(collectLayout);

      if (
        layout.activeContentClipped ||
        layout.documentOverflow ||
        layout.mobileProjectsNotStacked ||
        layout.navCollision ||
        layout.navOverlayCollision ||
        layout.overflowingElements.length
      ) {
        failures.push(`${viewport.width}px home/${scene}: ${JSON.stringify(layout)}`);
      }
    }
  }

  await page.close();
}

await browser.close();

if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log("Responsive check passed at 320, 375, 390, 768, and 1440px.");
}
