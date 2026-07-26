import { chromium, devices } from "@playwright/test";
import { PNG } from "pngjs";

const url = process.env.PORTFOLIO_URL ?? "http://localhost:3000";

async function sampleCanvases(page) {
  const canvases = page.locator("canvas:visible");
  const samples = [];

  for (let index = 0; index < (await canvases.count()); index += 1) {
    const canvas = canvases.nth(index);
    await canvas.scrollIntoViewIfNeeded();
    await page.waitForTimeout(650);
    const screenshot = PNG.sync.read(await canvas.screenshot());
    const [baseR, baseG, baseB] = screenshot.data;
    let litPixels = 0;
    let variedPixels = 0;

    for (let pixel = 0; pixel < screenshot.data.length; pixel += 4) {
      const red = screenshot.data[pixel];
      const green = screenshot.data[pixel + 1];
      const blue = screenshot.data[pixel + 2];

      if (red + green + blue > 22) litPixels += 1;
      if (Math.abs(red - baseR) + Math.abs(green - baseG) + Math.abs(blue - baseB) > 28) {
        variedPixels += 1;
      }
    }

    samples.push({
      width: screenshot.width,
      height: screenshot.height,
      litPixels,
      variedPixels,
    });
  }

  return samples;
}

async function inspect(name, contextOptions, screenshotPath) {
  const browser = await chromium.launch();
  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();
  const errors = [];

  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("requestfailed", (request) =>
    errors.push(`request: ${request.failure()?.errorText} ${request.url()}`),
  );
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });

  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(3200);
  await page.screenshot({ path: screenshotPath, timeout: 60000 });
  const canvases = await sampleCanvases(page);

  await browser.close();
  console.log(JSON.stringify({ name, canvases, errors }, null, 2));

  if (errors.length) process.exitCode = 1;
  if (!canvases.length || canvases.some((canvas) => canvas.litPixels === 0 || canvas.variedPixels === 0)) {
    process.exitCode = 1;
  }
}

await inspect(
  "desktop",
  { viewport: { width: 1440, height: 1100 } },
  "artifacts/home-desktop.png",
);
await inspect("mobile", devices["iPhone 14"], "artifacts/home-mobile.png");
