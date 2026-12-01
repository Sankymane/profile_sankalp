import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const BASE_URL = process.env.PORTFOLIO_URL || "http://localhost:3001";

function verifyRepoAssets() {
  const requiredMedia = [
    "public/media/hero-dive.mp4",
    "public/media/hero-dive-poster.jpg",
    "public/media/sankalp-lanyard.jpg",
    "public/media/cricket.mp4",
    "public/media/cricket-end.jpg",
    "public/media/bike.mp4",
    "public/media/car.mp4",
    "public/media/speaking.mp4",
    "public/media/sankalp-laptop.jpg",
    "public/media/sankalp-neon.jpg",
    "public/media/sankalp-aquarium.jpg",
  ];

  for (const rel of requiredMedia) {
    const abs = path.resolve(process.cwd(), rel);
    assert.ok(fs.existsSync(abs), `Missing required media asset: ${rel}`);
    assert.ok(fs.statSync(abs).size > 1000, `Media asset appears empty: ${rel}`);
  }
  console.log(`✓ Verified ${requiredMedia.length} media assets in public/media/`);
}

async function verifyBrowserIfAvailable() {
  let chromium;
  try {
    const require = createRequire(import.meta.url);
    ({ chromium } = require("playwright-core"));
  } catch {
    console.log("ℹ playwright-core not installed locally; skipping headless browser assertions.");
    return;
  }

  const browser = await chromium.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
    args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"],
  });

  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));

    const res = await page.goto(BASE_URL, { waitUntil: "networkidle", timeout: 30000 });
    assert.equal(res?.status(), 200, `Expected HTTP 200 from ${BASE_URL}`);

    await page.waitForTimeout(1000);
    const heroState = await page.evaluate(() => {
      const video = document.querySelector("#hero video");
      const rect = video?.getBoundingClientRect();
      return {
        paused: video?.paused,
        currentTime: video?.currentTime,
        width: rect?.width ?? 0,
        height: rect?.height ?? 0,
      };
    });

    assert.equal(heroState.paused, true, "Hero video must be static/paused at initial load");
    assert.equal(heroState.currentTime, 0, "Hero video must start at t=0");
    assert.ok(heroState.width >= 1440 && heroState.height >= 900, "Hero video container must cover viewport");

    // Scroll forward into MacBook OS
    await page.mouse.move(720, 450);
    for (let i = 0; i < 12; i++) {
      await page.mouse.wheel(0, 150);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(500);
    const osVisible = await page.getByText("SANKALP.OS • INSIDE THE WORK").isVisible();
    assert.equal(osVisible, true, "MacBook SANKALP.OS display must appear at end of video scrub");

    assert.equal(errors.length, 0, `Unexpected page errors: ${errors.join(", ")}`);
    console.log("✓ Passed live browser Hero video static-start + forward scrub assertions");
  } finally {
    await browser.close();
  }
}

verifyRepoAssets();
await verifyBrowserIfAvailable();
