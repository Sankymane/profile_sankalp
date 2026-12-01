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

function loadChromium() {
  const require = createRequire(import.meta.url);
  for (const candidate of ["playwright-core", "/tmp/pw-check/node_modules/playwright-core"]) {
    try {
      const mod = require(candidate);
      if (mod?.chromium) return mod.chromium;
    } catch {
      // Try next location
    }
  }
  return null;
}

async function verifyBrowserIfAvailable() {
  const chromium = loadChromium();
  if (!chromium) {
    console.log("ℹ playwright-core not installed; skipping live headless browser assertions.");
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
      const heroSections = document.querySelectorAll("#hero").length;
      const strayOuterSections = document.querySelectorAll("section:not(#hero):not([id^='os-'])").length;
      const topSections = heroSections === 1 && strayOuterSections === 0 ? 1 : 0;
      const badge = Array.from(document.querySelectorAll("span")).find((el) =>
        el.textContent?.includes("SANKALP")
      )?.closest(".scale-\\[0\\.86\\]");
      const badgeRect = badge?.getBoundingClientRect();
      return {
        paused: video?.paused,
        currentTime: video?.currentTime,
        width: rect?.width ?? 0,
        height: rect?.height ?? 0,
        topSections,
        badgeTop: badgeRect?.top ?? 0,
        badgeRight: badgeRect ? window.innerWidth - badgeRect.right : 0,
      };
    });

    assert.equal(heroState.paused, true, "Hero video must be static/paused at initial load");
    assert.equal(heroState.currentTime, 0, "Hero video must start at t=0");
    assert.ok(heroState.width >= 1440 && heroState.height >= 900, "Hero video container must cover viewport");
    assert.equal(heroState.topSections, 1, "Only #hero should render below <main>; all chapters live inside laptop");

    // Scroll forward into MacBook Pro pause plateau (~900px) and verify clean pause at top of laptop site
    await page.mouse.move(720, 450);
    for (let i = 0; i < 6; i++) {
      await page.mouse.wheel(0, 150);
      await page.waitForTimeout(55);
    }
    await page.waitForTimeout(600);

    const osVisible = await page.getByText("sankalpmane.dev/world").isVisible();
    assert.equal(osVisible, true, "White LaptopWebsiteOS must appear inside the MacBook at end of scrub");

    const osDetails = await page.evaluate(() => {
      const scroller = document.querySelector("#hero [data-laptop-scroller='true']");
      const bg = scroller ? getComputedStyle(scroller).backgroundColor : "";
      const sectionsPresent = [
        "#os-projects",
        "#os-cricket",
        "#os-bikes",
        "#os-cars",
        "#os-speaking",
        "#os-mind",
        "#os-culture",
        "#os-academics",
      ].every((id) => Boolean(document.querySelector(`#hero ${id}`)));
      return {
        bg,
        sectionsPresent,
        initialScrollTop: scroller?.scrollTop ?? -1,
      };
    });

    assert.equal(osDetails.bg, "rgb(255, 255, 255)", "LaptopWebsiteOS interior must use crisp white theme");
    assert.equal(osDetails.sectionsPresent, true, "All chapters must render inside the MacBook screen");
    assert.ok(
      osDetails.initialScrollTop <= 20,
      `Expected pause plateau to keep laptop top homepage framed initially, got scrollTop=${osDetails.initialScrollTop}`
    );

    // Continue scrolling past the open-laptop pause plateau into LaptopWebsiteOS content
    for (let i = 0; i < 14; i++) {
      await page.mouse.wheel(0, 220);
      await page.waitForTimeout(55);
    }
    await page.waitForTimeout(550);

    const scrolledInsideTop = await page.evaluate(() => {
      const scroller = document.querySelector("#hero [data-laptop-scroller='true']");
      return scroller ? scroller.scrollTop : 0;
    });
    assert.ok(scrolledInsideTop > 200, `Expected LaptopWebsiteOS to scroll internally, got scrollTop=${scrolledInsideTop}`);

    // Scroll back up to exit back toward Hero cleanly
    for (let i = 0; i < 24; i++) {
      await page.mouse.wheel(0, -240);
      await page.waitForTimeout(50);
    }
    await page.waitForTimeout(700);
    const returnedTopY = await page.evaluate(() => window.scrollY);
    assert.ok(returnedTopY < 300, `Expected unscrolling to smoothly return toward Hero start, got scrollY=${returnedTopY}`);

    assert.equal(errors.length, 0, `Unexpected page errors: ${errors.join(", ")}`);
    console.log("✓ Passed live browser white-theme Laptop OS & Hero video scrub assertions");

    // Verify mobile phone viewport displays Developer Request + sankalp-neon.jpg cleanly
    const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const mobileErrors = [];
    mobilePage.on("pageerror", (err) => mobileErrors.push(err.message));

    await mobilePage.goto(BASE_URL, { waitUntil: "networkidle", timeout: 30000 });
    await mobilePage.waitForTimeout(700);

    const mobileState = await mobilePage.evaluate(() => {
      const gate = document.querySelector("#mobile-developer-request");
      const hero = document.querySelector("#hero");
      const img = gate?.querySelector("img");
      return {
        gatePresent: Boolean(gate),
        heroPresent: Boolean(hero),
        imgSrc: img?.getAttribute("src") ?? "",
        imgLoaded: Boolean(img && img.complete && img.naturalWidth > 0),
        text: gate?.textContent ?? "",
      };
    });

    assert.equal(mobileState.gatePresent, true, "Mobile phone must show #mobile-developer-request gate");
    assert.equal(mobileState.heroPresent, false, "Desktop #hero must not render on mobile phone");
    assert.ok(mobileState.imgSrc.includes("sankalp-neon.jpg"), "Mobile gate must use Sankalp Element 2 image");
    assert.equal(mobileState.imgLoaded, true, "Mobile gate Sankalp image must load completely");
    assert.ok(
      mobileState.text.toLowerCase().includes("developer request") &&
        mobileState.text.toLowerCase().includes("please visit on desktop"),
      "Mobile gate must display Developer Request and Please Visit On Desktop copy"
    );
    assert.equal(mobileErrors.length, 0, `Unexpected mobile page errors: ${mobileErrors.join(", ")}`);
    console.log("✓ Passed live mobile phone Developer Request gate assertions");
  } finally {
    await browser.close();
  }
}

verifyRepoAssets();
await verifyBrowserIfAvailable();
