// ESTATE & CO. Phase F/G QA harness. Usage: BASE_URL=http://localhost:3300 node scripts/qa.mjs
import { chromium } from "playwright-core";
import { homedir } from "node:os";
import { join } from "node:path";
import { readdirSync, existsSync, writeFileSync } from "node:fs";

const BASE = (process.env.BASE_URL ?? "http://localhost:3300").replace(/\/$/, "");
const DETAIL_SLUG = "contemporary-villa-dha-phase-6";
const DETAIL = `${BASE}/properties/${DETAIL_SLUG}`;
const LISTINGS = [
  ["contemporary-villa-dha-phase-6", "Contemporary Villa with Pool", "Rs. 22 Crore"],
  ["family-house-bahria-town-phase-8", "Elegant Family House", "Rs. 4.25 Crore"],
  ["skyline-apartment-f-11", "Skyline Apartment", "Rs. 2.85 Crore"],
  ["heritage-residence-f-7", "Heritage Residence with Pool", "Rs. 32 Crore"],
  ["margalla-view-apartment-e-11", "Margalla View Apartment", "Rs. 150,000/month"],
  ["modern-house-g-13", "Modern Corner House", "Rs. 3.4 Crore"],
  ["lakeview-villa-bani-gala", "Lakeview Villa", "Rs. 14.75 Crore"],
  ["commercial-floor-gulberg-greens", "Commercial Floor, Gulberg Greens", "Rs. 6.9 Crore"],
  ["kanal-plot-dha-phase-5", "1 Kanal Plot, DHA Phase 5", "Rs. 5.6 Crore"],
  ["poolside-house-bahria-town-rent", "Poolside House for Rent", "Rs. 275,000/month"],
  ["garden-apartment-gulberg-greens", "Garden Apartment", "Rs. 95,000/month"],
  ["classic-house-chaklala-scheme-3", "Classic Family House", "Rs. 2.95 Crore"],
];
const AGENTS = ["Hamza Tariq", "Mahnoor Aslam", "Usman Khalid", "Zainab Raza"];

function chromiumPath() {
  const root = join(homedir(), ".cache/ms-playwright");
  for (const d of readdirSync(root).sort().reverse())
    for (const r of ["chrome-linux/chrome", "chrome-linux64/chrome", "chrome-headless-shell-linux64/chrome-headless-shell"]) {
      const p = join(root, d, r);
      if (existsSync(p)) return p;
    }
  throw new Error("Chromium not found in ~/.cache/ms-playwright");
}

const results = [];
const failures = [];
const check = (name, pass, detail = "") => {
  results.push(Boolean(pass));
  if (!pass) failures.push(`${name}${detail ? " — " + detail : ""}`);
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
};

const browser = await chromium.launch({ executablePath: chromiumPath(), args: ["--no-sandbox"] });

async function newPage(opts = {}) {
  const page = await browser.newPage(opts);
  page._errors = [];
  page._bad = [];
  page.on("console", (m) => { if (m.type() === "error") page._errors.push(m.text()); });
  page.on("pageerror", (e) => page._errors.push(String(e)));
  page.on("requestfailed", (r) => page._bad.push(`FAILED ${r.url()}`));
  page.on("response", (r) => { if (r.status() >= 400) page._bad.push(`${r.status()} ${r.url()}`); });
  return page;
}
async function scrollAll(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 450) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 190));
    }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(1000);
}
const cardTitles = (page) => page.locator("#properties article h3").allInnerTexts();
const cardCount = (page) => page.locator("#properties article").count();
async function resetSearch(page) {
  await page.locator('form[aria-label="Property search"]').getByRole("button", { name: "Reset Filters" }).click();
  await page.waitForTimeout(300);
}

// ---------- 1. Responsive matrix: home + detail ----------
for (const [name, url] of [["home", BASE], ["detail", DETAIL]]) {
  for (const w of [320, 375, 430, 768, 1024, 1440]) {
    const page = await newPage({ viewport: { width: w, height: 900 } });
    await page.goto(url, { waitUntil: "load" });
    await scrollAll(page);
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 8000 }).catch(() => {});
    const m = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      iw: innerWidth,
      h1: document.querySelectorAll("h1").length,
      imgs: [...document.images].map((i) => ({ ok: i.complete && i.naturalWidth > 0, alt: i.alt })),
      hamburger: (() => { const b = document.querySelector('button[aria-label*="navigation menu"]'); return b ? getComputedStyle(b).display !== "none" && b.offsetParent !== null : false; })(),
      desktopNav: (() => { const n = document.querySelector('nav[aria-label="Primary"]'); return n ? getComputedStyle(n).display !== "none" : false; })(),
    }));
    check(`${name} ${w}px zero overflow`, m.sw <= m.iw, `scrollWidth=${m.sw} inner=${m.iw}`);
    check(`${name} ${w}px zero console/page errors`, page._errors.length === 0, page._errors.join(";").slice(0, 200));
    check(`${name} ${w}px zero failed/4xx-5xx requests`, page._bad.length === 0, page._bad.join(";").slice(0, 200));
    check(`${name} ${w}px images load with alt`, m.imgs.length > 0 && m.imgs.every((i) => i.ok && i.alt.trim().length > 0), `${m.imgs.filter((i) => i.ok).length}/${m.imgs.length}`);
    check(`${name} ${w}px single H1`, m.h1 === 1);
    check(`${name} ${w}px nav mode`, w < 1024 ? m.hamburger && !m.desktopNav : m.desktopNav && !m.hamburger, `hamburger=${m.hamburger} desktop=${m.desktopNav}`);
    if (name === "home" && w === 1440) await page.screenshot({ path: "docs/screenshots/phase-g-desktop.png", fullPage: true });
    if (name === "home" && w === 375) await page.screenshot({ path: "docs/screenshots/phase-g-mobile.png", fullPage: true });
    if (name === "home" && w === 320) await page.screenshot({ path: "docs/screenshots/phase-g-320.png", fullPage: true });
    await page.close();
  }
}

// hero fits first viewport (desktop + mobile)
for (const w of [1440, 375]) {
  const page = await newPage({ viewport: { width: w, height: 900 } });
  await page.goto(BASE, { waitUntil: "load" });
  const hero = await page.evaluate(() => {
    const h1 = document.querySelector("h1").getBoundingClientRect();
    return { top: h1.top, bottom: h1.bottom, vh: innerHeight, text: document.querySelector("h1").textContent };
  });
  check(`hero headline in first viewport ${w}px`, hero.top >= 0 && hero.bottom <= hero.vh && /Find a Place to/.test(hero.text), JSON.stringify(hero));
  await page.close();
}

// ---------- 2. Routes: legal, icon, all 12 detail pages ----------
{
  const page = await newPage({ viewport: { width: 1280, height: 900 } });
  for (const path of ["/privacy", "/terms", "/icon.svg"]) {
    const res = await page.goto(BASE + path, { waitUntil: "load" });
    check(`${path} returns 200`, res.status() === 200, `status=${res.status()}`);
  }
  for (const [slug, title, price] of LISTINGS) {
    const res = await page.goto(`${BASE}/properties/${slug}`, { waitUntil: "load" });
    const h1 = await page.locator("h1").innerText().catch(() => "");
    const body = await page.locator("body").innerText();
    const docTitle = await page.title();
    check(`detail ${slug} 200 + title + price`, res.status() === 200 && h1.includes(title) && body.includes(price) && docTitle.includes(title), `status=${res.status()} h1="${h1}"`);
  }
  check("detail sweep zero console errors", page._errors.length === 0, page._errors.join(";").slice(0, 200));
  await page.close();
}

// ---------- 3. Tap targets at 375px (home + detail) ----------
for (const [name, url] of [["home", BASE], ["detail", DETAIL]]) {
  const page = await newPage({ viewport: { width: 375, height: 900 } });
  await page.goto(url, { waitUntil: "load" });
  await scrollAll(page);
  const small = await page.evaluate(() => {
    const els = [...document.querySelectorAll('a[href], button, input, select, textarea, [role="button"]')];
    return els
      .filter((el) => {
        if (el.classList.contains("sr-only")) return false;
        const s = getComputedStyle(el);
        if (s.display === "none" || s.visibility === "hidden") return false;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return false;
        // documented exception: truly inline text links inside a paragraph
        if (el.tagName === "A" && el.closest("p") && s.display === "inline") return false;
        return r.height < 43.5 || r.width < 43.5;
      })
      .map((el) => `${el.tagName} "${(el.getAttribute("aria-label") || el.textContent || el.id).trim().slice(0, 40)}" ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`);
  });
  check(`${name} 375px tap targets >=44px`, small.length === 0, small.slice(0, 8).join(" | "));
  await page.close();
}

// ---------- 4. Link crawl home + detail ----------
for (const [name, url] of [["home", BASE], ["detail", DETAIL]]) {
  const page = await newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(500);
  const links = await page.evaluate(() =>
    [...document.querySelectorAll("a[href]")].map((a) => ({
      href: a.getAttribute("href"), target: a.target, rel: a.rel,
    })),
  );
  const dead = links.filter((l) => l.href === "#" || l.href === "");
  check(`${name} no dead # links`, dead.length === 0, `${links.length} links`);
  const anchors = links.filter((l) => l.href.startsWith("#") && l.href.length > 1);
  const missing = await page.evaluate((hs) => hs.filter((h) => !document.querySelector(h)), anchors.map((a) => a.href));
  check(`${name} anchors resolve`, missing.length === 0, missing.join(","));
  const tel = links.filter((l) => l.href.startsWith("tel:"));
  const mail = links.filter((l) => l.href.startsWith("mailto:"));
  check(`${name} tel/mailto well-formed`, tel.length > 0 && mail.length > 0 && tel.every((l) => /^tel:\+92\d+$/.test(l.href)) && mail.every((l) => l.href.includes("@")), `tel=${tel.length} mail=${mail.length}`);
  const ext = links.filter((l) => /^https?:\/\//.test(l.href));
  check(`${name} external https + noopener + _blank`, ext.length > 0 && ext.every((l) => l.href.startsWith("https://") && l.rel.includes("noopener") && l.target === "_blank"), `${ext.length} external`);
  const internal = [...new Set(links.filter((l) => l.href.startsWith("/properties/")).map((l) => l.href))];
  check(`${name} property links point at known slugs`, internal.every((h) => LISTINGS.some(([s]) => h === `/properties/${s}`)), internal.join(","));
  await page.close();
}

// category + footer preset buttons, deep links
{
  const page = await newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE, { waitUntil: "load" }); await page.waitForTimeout(500);
  const presets = [["Apartments", 3], ["Houses", 4], ["Luxury Villas", 3], ["Commercial Properties", 1], ["Plots", 1], ["Rental Properties", 3]];
  for (const [label, n] of presets) {
    await page.locator("#categories").scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: `Explore ${label}` }).click();
    await page.waitForTimeout(500);
    check(`category Explore ${label} -> ${n}`, (await cardCount(page)) === n, `got ${await cardCount(page)}`);
    await resetSearch(page);
  }
  for (const [label, n] of [["Apartments", 3], ["Rental Properties", 3]]) {
    await page.locator("footer").scrollIntoViewIfNeeded();
    await page.locator("footer").getByRole("button", { name: label, exact: true }).click();
    await page.waitForTimeout(600);
    check(`footer preset ${label} -> ${n}`, (await cardCount(page)) === n, `got ${await cardCount(page)}`);
    await resetSearch(page);
  }
  await page.close();

  for (const [qs, n, label] of [["?transaction=rent#properties", 3, "transaction=rent"], ["?type=Apartment#properties", 3, "type=Apartment"], ["?transaction=buy#properties", 9, "transaction=buy"]]) {
    const p = await newPage({ viewport: { width: 1440, height: 900 } });
    await p.goto(BASE + "/" + qs, { waitUntil: "load" }); await p.waitForTimeout(800);
    check(`deep link ${label} -> ${n}`, (await cardCount(p)) === n, `got ${await cardCount(p)}`);
    await p.close();
  }
  const p = await newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(`${BASE}/?property=skyline-apartment-f-11#inquiry`, { waitUntil: "load" }); await p.waitForTimeout(800);
  check("deep link ?property= preselects inquiry", (await p.locator("#inquiry-property").inputValue()) === "skyline-apartment-f-11");
  await p.close();
}

// ---------- 5. Search / filter / sort exhaustive ----------
{
  const page = await newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE, { waitUntil: "load" }); await page.waitForTimeout(600);
  check("default featured 6", (await cardCount(page)) === 6);
  check("default featured order", JSON.stringify(await cardTitles(page)) === JSON.stringify(["Lakeview Villa", "Contemporary Villa with Pool", "Poolside House for Rent", "Elegant Family House", "Skyline Apartment", "Heritage Residence with Pool"]), (await cardTitles(page)).join(" | "));

  await page.locator("#search-location").fill("BAHRIA"); await page.waitForTimeout(300);
  check("location case-insensitive BAHRIA -> 2", (await cardCount(page)) === 2);
  await resetSearch(page);
  await page.locator("#search-location").fill("dha"); await page.waitForTimeout(300);
  check("location dha -> 2", (await cardCount(page)) === 2);
  await resetSearch(page);

  for (const [type, n] of [["Apartment", 3], ["House", 4], ["Luxury Villa", 3], ["Commercial", 1], ["Plot", 1]]) {
    await page.locator("#search-type").selectOption(type); await page.waitForTimeout(300);
    check(`type ${type} -> ${n}`, (await cardCount(page)) === n, `got ${await cardCount(page)}`);
    await resetSearch(page);
  }
  const group = page.getByRole("group", { name: "Buy or rent" });
  await group.getByRole("button", { name: "Buy", exact: true }).click(); await page.waitForTimeout(300);
  check("transaction Buy -> 9", (await cardCount(page)) === 9);
  await group.getByRole("button", { name: "Rent", exact: true }).click(); await page.waitForTimeout(300);
  check("transaction Rent -> 3", (await cardCount(page)) === 3);
  check("rent toggle aria-pressed", (await group.getByRole("button", { name: "Rent", exact: true }).getAttribute("aria-pressed")) === "true");
  await resetSearch(page);

  await page.locator("#search-min").fill("40000000"); await page.waitForTimeout(300);
  check("min price 4 crore -> 6", (await cardCount(page)) === 6, `got ${await cardCount(page)}`);
  await resetSearch(page);
  await page.locator("#search-max").fill("30000000"); await page.waitForTimeout(300);
  check("max price 3 crore -> 5", (await cardCount(page)) === 5, `got ${await cardCount(page)}`);
  await resetSearch(page);
  await page.locator("#search-min").fill("30000000");
  await page.locator("#search-max").fill("60000000"); await page.waitForTimeout(300);
  check("price band 3-6 crore -> 3", (await cardCount(page)) === 3, (await cardTitles(page)).join(" | "));
  await resetSearch(page);
  await page.locator("#search-min").fill("50000000");
  await page.locator("#search-max").fill("10000000"); await page.waitForTimeout(300);
  check("min>max -> empty state (no crash)", (await cardCount(page)) === 0 && (await page.locator("#properties").innerText()).includes("No properties match"));
  await page.locator("#properties").getByRole("button", { name: "Reset Filters" }).click(); await page.waitForTimeout(300);
  check("empty-state reset restores featured 6", (await cardCount(page)) === 6);

  await page.locator("#search-beds").selectOption("5"); await page.waitForTimeout(300);
  check("bedrooms 5+ -> 3", (await cardCount(page)) === 3);
  await resetSearch(page);
  // combined: bahria + rent + 4 beds
  await page.locator("#search-location").fill("bahria");
  await group.getByRole("button", { name: "Rent", exact: true }).click();
  await page.locator("#search-beds").selectOption("4"); await page.waitForTimeout(300);
  check("combined location+rent+beds -> 1", (await cardCount(page)) === 1 && (await cardTitles(page))[0] === "Poolside House for Rent");
  await resetSearch(page);
  await page.locator("#search-type").selectOption("Apartment");
  await group.getByRole("button", { name: "Buy", exact: true }).click(); await page.waitForTimeout(300);
  check("combined type+buy -> 1", (await cardCount(page)) === 1 && (await cardTitles(page))[0] === "Skyline Apartment");
  await resetSearch(page);

  // chips: remove individually, clear all
  await page.locator("#search-location").fill("dha");
  await page.locator("#search-type").selectOption("Plot"); await page.waitForTimeout(300);
  check("chips setup dha+Plot -> 1", (await cardCount(page)) === 1);
  check("two chips shown", (await page.locator("ul[aria-label='Active filters'] > li").count()) === 3); // 2 chips + Clear all
  await page.getByRole("button", { name: "Remove filter Location: dha" }).click(); await page.waitForTimeout(300);
  check("chip remove location keeps Plot filter", (await cardCount(page)) === 1 && (await page.locator("#search-location").inputValue()) === "" && (await page.locator("#search-type").inputValue()) === "Plot");
  await page.getByRole("button", { name: "Clear all" }).click(); await page.waitForTimeout(300);
  check("clear all restores featured 6", (await cardCount(page)) === 6 && (await page.locator("ul[aria-label='Active filters']").count()) === 0);

  // browse-all + sorts verify full order
  await page.getByRole("button", { name: /Browse All 12 Properties/ }).click(); await page.waitForTimeout(400);
  check("browse all -> 12", (await cardCount(page)) === 12);
  await page.locator("#sort").selectOption("price-asc"); await page.waitForTimeout(300);
  let titles = await cardTitles(page);
  check("sort price low->high order", titles[0] === "Garden Apartment" && titles[1] === "Margalla View Apartment" && titles[2] === "Poolside House for Rent" && titles[11] === "Heritage Residence with Pool", titles.join(" | "));
  await page.locator("#sort").selectOption("price-desc"); await page.waitForTimeout(300);
  titles = await cardTitles(page);
  check("sort price high->low order", titles[0] === "Heritage Residence with Pool" && titles[11] === "Garden Apartment", titles.join(" | "));
  await page.locator("#sort").selectOption("newest"); await page.waitForTimeout(300);
  titles = await cardTitles(page);
  check("sort newest order", titles[0] === "Lakeview Villa" && titles[1] === "Contemporary Villa with Pool" && titles[2] === "Margalla View Apartment" && titles[11] === "Classic Family House", titles.join(" | "));
  await page.locator("#sort").selectOption("featured"); await page.waitForTimeout(300);
  titles = await cardTitles(page);
  check("sort featured order", titles[0] === "Lakeview Villa" && titles[5] === "Heritage Residence with Pool" && titles[6] === "Margalla View Apartment", titles.join(" | "));
  // sort + filter together
  await group.getByRole("button", { name: "Rent", exact: true }).click();
  await page.locator("#sort").selectOption("price-asc"); await page.waitForTimeout(300);
  titles = await cardTitles(page);
  check("filter+sort together (rent asc)", JSON.stringify(titles) === JSON.stringify(["Garden Apartment", "Margalla View Apartment", "Poolside House for Rent"]), titles.join(" | "));
  await resetSearch(page);
  await page.getByRole("button", { name: /Browse All 12 Properties/ }).click(); await page.waitForTimeout(300);
  await page.getByRole("button", { name: "Show Featured Only" }).click(); await page.waitForTimeout(300);
  check("show featured only -> 6", (await cardCount(page)) === 6);

  // favourite toggle aria
  const fav = page.locator("#properties").getByRole("button", { name: /Lakeview Villa (to|from) favourites/ });
  await fav.click(); await page.waitForTimeout(200);
  check("favourite aria-pressed true", (await fav.getAttribute("aria-pressed")) === "true");
  await fav.click(); await page.waitForTimeout(200);
  check("favourite aria-pressed false after untoggle", (await fav.getAttribute("aria-pressed")) === "false");
  check("search section zero console errors", page._errors.length === 0, page._errors.join(";").slice(0, 200));
  await page.close();
}

// ---------- 6. Detail gallery, lightbox, similar, enquire ----------
{
  const page = await newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(DETAIL, { waitUntil: "load" }); await page.waitForTimeout(500);
  const body = () => page.locator("body").innerText();
  check("gallery counter starts 1/4", (await body()).includes("1 / 4"));
  await page.getByRole("button", { name: "Previous photo" }).first().click(); await page.waitForTimeout(250);
  check("gallery prev wraps 1->4", (await body()).includes("4 / 4"));
  await page.getByRole("button", { name: "Next photo" }).first().click(); await page.waitForTimeout(250);
  check("gallery next wraps 4->1", (await body()).includes("1 / 4"));
  for (let i = 2; i <= 4; i++) {
    await page.getByRole("button", { name: new RegExp(`Show photo ${i}:`) }).click(); await page.waitForTimeout(200);
    check(`thumbnail ${i} -> ${i}/4`, (await body()).includes(`${i} / 4`));
  }
  const opener = page.getByRole("button", { name: /full screen viewer/ });
  await opener.focus(); await opener.click(); await page.waitForTimeout(350);
  const dlg = page.getByRole("dialog", { name: /photo viewer/ });
  check("lightbox opens", await dlg.isVisible());
  check("lightbox scroll locked", await page.evaluate(() => document.body.style.overflow === "hidden"));
  await page.keyboard.press("ArrowRight"); await page.waitForTimeout(200);
  check("lightbox ArrowRight wraps 4->1", (await dlg.innerText()).includes("1 / 4"));
  await page.keyboard.press("ArrowLeft"); await page.waitForTimeout(200);
  check("lightbox ArrowLeft wraps 1->4", (await dlg.innerText()).includes("4 / 4"));
  for (let i = 0; i < 10; i++) await page.keyboard.press("Tab");
  check("lightbox focus trapped", await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]')));
  await page.mouse.click(30, 30); await page.waitForTimeout(350);
  check("lightbox backdrop click closes", (await page.getByRole("dialog").count()) === 0);
  await opener.click(); await page.waitForTimeout(350);
  await page.keyboard.press("Escape"); await page.waitForTimeout(300);
  check("lightbox Escape closes + scroll restored", (await page.getByRole("dialog").count()) === 0 && await page.evaluate(() => document.body.style.overflow !== "hidden"));
  check("lightbox focus returned to opener", await page.evaluate(() => document.activeElement?.getAttribute("aria-label")?.includes("full screen")));
  // similar links navigate
  const similar = page.locator("section[aria-labelledby='similar-properties'] article");
  check("similar properties = 3", (await similar.count()) === 3);
  const simHref = await similar.first().getByRole("link", { name: /View details of/ }).getAttribute("href");
  await similar.first().getByRole("link", { name: /View details of/ }).click();
  await page.waitForURL(new RegExp(simHref.replace(/\//g, "\\/"))); await page.waitForTimeout(500);
  check("similar link navigates to detail", page.url().includes(simHref), page.url());
  await page.goto(DETAIL, { waitUntil: "load" }); await page.waitForTimeout(500);
  await page.getByRole("link", { name: "Enquire About This Property" }).click();
  await page.waitForTimeout(900);
  check("enquire preselects inquiry property", (await page.locator("#inquiry-property").inputValue()) === DETAIL_SLUG);
  check("detail flow zero console errors", page._errors.length === 0, page._errors.join(";").slice(0, 200));
  await page.close();
}

// ---------- 7. Agent modals (all 4) + FAQ (all 5) ----------
{
  const page = await newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE, { waitUntil: "load" }); await page.waitForTimeout(500);
  await page.locator("#agents").scrollIntoViewIfNeeded();
  for (const name of AGENTS) {
    const btn = page.getByRole("button", { name: `View profile of ${name}` });
    await btn.click(); await page.waitForTimeout(350);
    const dlg = page.getByRole("dialog");
    const text = await dlg.innerText();
    const listings = await dlg.locator("a[href^='/properties/']").count();
    check(`agent modal ${name}: bio + listings + fictional label`, text.includes(name) && listings >= 1 && /fictional/i.test(text), `listings=${listings}`);
    for (let i = 0; i < 12; i++) await page.keyboard.press("Tab");
    check(`agent modal ${name}: focus trapped`, await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]')));
    await page.keyboard.press("Escape"); await page.waitForTimeout(300);
    check(`agent modal ${name}: Escape closes + focus returns`, (await page.getByRole("dialog").count()) === 0 && await page.evaluate((n) => document.activeElement?.getAttribute("aria-label") === `View profile of ${n}`, name));
  }
  await page.locator("#faq").scrollIntoViewIfNeeded();
  for (let i = 0; i < 5; i++) {
    const btn = page.locator(`#faq-button-${i}`);
    check(`faq ${i} aria-controls`, (await btn.getAttribute("aria-controls")) === `faq-panel-${i}`);
    await btn.focus();
    const wasOpen = (await btn.getAttribute("aria-expanded")) === "true";
    await page.keyboard.press("Enter"); await page.waitForTimeout(250);
    check(`faq ${i} keyboard toggles`, (await btn.getAttribute("aria-expanded")) === String(!wasOpen));
    if (!wasOpen) check(`faq ${i} panel visible + labelledby`, await page.locator(`#faq-panel-${i}`).isVisible() && (await page.locator(`#faq-panel-${i}`).getAttribute("aria-labelledby")) === `faq-button-${i}`);
    await page.keyboard.press("Space"); await page.waitForTimeout(250);
    check(`faq ${i} keyboard toggles back`, (await btn.getAttribute("aria-expanded")) === String(wasOpen));
  }
  await page.close();
}

// ---------- 8. Forms ----------
async function labelsOk(page, ids) {
  return page.evaluate((ids) => ids.every((id) => !!document.querySelector(`label[for="${id}"]`)), ids);
}
{
  // inquiry
  const page = await newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(BASE, { waitUntil: "load" }); await page.waitForTimeout(500);
  check("inquiry labels present", await labelsOk(page, ["inquiry-name", "inquiry-email", "inquiry-phone", "inquiry-type", "inquiry-property", "inquiry-message"]));
  await page.locator("#inquiry").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: /Send Inquiry/ }).click(); await page.waitForTimeout(300);
  check("inquiry empty -> 6 errors", (await page.locator("#inquiry [role='alert']").count()) === 6, `${await page.locator("#inquiry [role='alert']").count()}`);
  check("inquiry first error focused", await page.evaluate(() => document.activeElement?.id === "inquiry-name"));
  await page.locator("#inquiry-name").fill("Al");
  await page.locator("#inquiry-email").fill("bad@");
  await page.locator("#inquiry-phone").fill("0300-ABC4567");
  await page.locator("#inquiry-property").selectOption({ index: 1 });
  await page.locator("#inquiry-type").selectOption("Buying");
  await page.locator("#inquiry-message").fill("short");
  await page.getByRole("button", { name: /Send Inquiry/ }).click(); await page.waitForTimeout(300);
  check("inquiry short name rejected", (await page.locator("#inquiry-name-error").innerText()).includes("too short"));
  check("inquiry bad email rejected", (await page.locator("#inquiry-email-error").innerText()).includes("valid email"));
  check("inquiry letters phone rejected", (await page.locator("#inquiry-phone-error").innerText()).includes("Pakistani mobile"));
  check("inquiry short message rejected", (await page.locator("#inquiry-message-error").innerText()).includes("at least 10"));
  await page.locator("#inquiry-name").fill("Test User");
  await page.locator("#inquiry-email").fill("test@example.com");
  await page.locator("#inquiry-phone").fill("12345");
  await page.locator("#inquiry-message").fill("I would like a viewing please.");
  await page.getByRole("button", { name: /Send Inquiry/ }).click(); await page.waitForTimeout(300);
  check("inquiry short phone rejected", (await page.locator("#inquiry-phone-error").count()) === 1);
  await page.locator("#inquiry-phone").fill("+92 300 1234567");
  await page.getByRole("button", { name: /Send Inquiry/ }).click(); await page.waitForTimeout(400);
  check("inquiry +92 phone accepted, demo success", (await page.locator("#inquiry [role='status']").innerText()).includes("nothing has been sent"));
  await page.getByRole("button", { name: "Send Another Inquiry" }).click(); await page.waitForTimeout(300);
  check("inquiry reset clears", (await page.locator("#inquiry-name").inputValue()) === "" && (await page.locator("#inquiry-property").inputValue()) === "");
  // 03xx variant
  await page.locator("#inquiry-name").fill("Test User");
  await page.locator("#inquiry-email").fill("test@example.com");
  await page.locator("#inquiry-phone").fill("03001234567");
  await page.locator("#inquiry-property").selectOption({ index: 2 });
  await page.locator("#inquiry-type").selectOption("Renting");
  await page.locator("#inquiry-message").fill("Is this available next month?");
  await page.getByRole("button", { name: /Send Inquiry/ }).click(); await page.waitForTimeout(400);
  check("inquiry 03xx phone accepted", (await page.locator("#inquiry [role='status']").count()) === 1);
  await page.close();
}
{
  // list your property
  const page = await newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(BASE, { waitUntil: "load" }); await page.waitForTimeout(500);
  check("list labels present", await labelsOk(page, ["list-owner", "list-phone", "list-email", "list-title", "list-type", "list-location", "list-price", "list-bedrooms", "list-bathrooms", "list-area", "list-description"]));
  await page.locator("#list-property").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: /Submit Property/ }).click(); await page.waitForTimeout(300);
  check("list empty -> 11 errors", (await page.locator("#list-property [role='alert']").count()) === 11, `${await page.locator("#list-property [role='alert']").count()}`);
  check("list first error focused", await page.evaluate(() => document.activeElement?.id === "list-owner"));
  // numeric validation
  await page.locator("#list-owner").fill("Test Owner");
  await page.locator("#list-phone").fill("0300 1234567");
  await page.locator("#list-email").fill("owner@example.com");
  await page.locator("#list-title").fill("Corner house near park");
  await page.locator("#list-type").selectOption("House");
  await page.locator("#list-location").fill("DHA Phase 6, Islamabad");
  await page.locator("#list-price").fill("abc");
  await page.locator("#list-bedrooms").fill("2.5");
  await page.locator("#list-bathrooms").fill("-1");
  await page.locator("#list-area").fill("0");
  await page.locator("#list-description").fill("Too short");
  await page.getByRole("button", { name: /Submit Property/ }).click(); await page.waitForTimeout(300);
  check("list non-numeric price rejected", (await page.locator("#list-price-error").innerText()).includes("greater than zero"));
  check("list fractional bedrooms rejected", (await page.locator("#list-bedrooms-error").innerText()).includes("whole number"));
  check("list negative bathrooms rejected", (await page.locator("#list-bathrooms-error").count()) === 1);
  check("list zero area rejected", (await page.locator("#list-area-error").count()) === 1);
  check("list short description rejected", (await page.locator("#list-description-error").innerText()).includes("at least 20"));
  // images: type, size, count, remove
  writeFileSync("/tmp/qa-not-image.txt", "hello");
  await page.locator("#list-images").setInputFiles("/tmp/qa-not-image.txt"); await page.waitForTimeout(300);
  check("list non-image rejected", (await page.locator("#list-property").innerText()).includes("is not an image file"));
  writeFileSync("/tmp/qa-big.jpg", Buffer.alloc(5 * 1024 * 1024 + 1024, 0xff));
  await page.locator("#list-images").setInputFiles("/tmp/qa-big.jpg"); await page.waitForTimeout(400);
  check("list >5MB image rejected", (await page.locator("#list-property").innerText()).includes("larger than 5 MB"));
  await page.locator("#list-images").setInputFiles(Array(9).fill("public/images/hero.jpg")); await page.waitForTimeout(600);
  check("list image count capped at 8", (await page.locator("#list-property ul[aria-label='Selected image previews'] li").count()) === 8 && (await page.locator("#list-property").innerText()).includes("at most 8 images"));
  await page.getByRole("button", { name: "Remove image hero.jpg" }).first().click(); await page.waitForTimeout(300);
  check("list image remove works", (await page.locator("#list-property ul[aria-label='Selected image previews'] li").count()) === 7);
  // valid submit
  await page.locator("#list-price").fill("42,500,000");
  await page.locator("#list-bedrooms").fill("4");
  await page.locator("#list-bathrooms").fill("5");
  await page.locator("#list-area").fill("10");
  await page.locator("#list-description").fill("A bright corner house with a lawn and double-height lounge.");
  await page.getByRole("button", { name: /Submit Property/ }).click(); await page.waitForTimeout(400);
  const success = await page.locator("#list-property [role='status']").innerText();
  check("list success states NOT published", success.includes("has not been published"), success.slice(0, 140));
  await page.getByRole("button", { name: "List Another Property" }).click(); await page.waitForTimeout(300);
  check("list reset clears fields + previews", (await page.locator("#list-owner").inputValue()) === "" && (await page.locator("#list-property ul[aria-label='Selected image previews'] li").count()) === 0);
  await page.close();
}
{
  // contact
  const page = await newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(BASE, { waitUntil: "load" }); await page.waitForTimeout(500);
  check("contact labels present", await labelsOk(page, ["contact-name", "contact-email", "contact-phone", "contact-message"]));
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: /Send Message/ }).click(); await page.waitForTimeout(300);
  check("contact empty -> 3 errors (phone optional)", (await page.locator("#contact [role='alert']").count()) === 3, `${await page.locator("#contact [role='alert']").count()}`);
  check("contact first error focused", await page.evaluate(() => document.activeElement?.id === "contact-name"));
  await page.locator("#contact-name").fill("Test User");
  await page.locator("#contact-email").fill("nope");
  await page.locator("#contact-phone").fill("999");
  await page.locator("#contact-message").fill("Hello, I am looking for a house.");
  await page.getByRole("button", { name: /Send Message/ }).click(); await page.waitForTimeout(300);
  check("contact bad email rejected", (await page.locator("#contact-email-error").count()) === 1);
  check("contact bad optional phone rejected", (await page.locator("#contact-phone-error").count()) === 1);
  await page.locator("#contact-email").fill("test@example.com");
  await page.locator("#contact-phone").fill("");
  await page.getByRole("button", { name: /Send Message/ }).click(); await page.waitForTimeout(400);
  check("contact success demo text (phone omitted)", (await page.locator("#contact div[role='status']").innerText()).includes("nothing has been sent"));
  await page.getByRole("button", { name: /Send Another Message|Write Another/ }).click().catch(() => {});
  await page.waitForTimeout(300);
  const resetOk = (await page.locator("#contact-name").count()) === 1 && (await page.locator("#contact-name").inputValue()) === "";
  check("contact reset clears", resetOk);
  await page.close();
}

// ---------- 9. Opening hours mocked (Asia/Karachi) ----------
const HOUR_CASES = [
  ["2026-12-21T03:00:00Z", "Closed · opens today at 9:00 AM", "Monday"],   // Mon 08:00 PKT
  ["2026-12-21T05:00:00Z", "Open now · closes 7:00 PM", "Monday"],          // Mon 10:00
  ["2026-12-19T13:30:00Z", "Open now · closes 7:00 PM", "Saturday"],        // Sat 18:30
  ["2026-12-19T14:30:00Z", "Closed · opens Sunday at 11:00 AM", "Saturday"],// Sat 19:30
  ["2026-12-20T05:00:00Z", "Closed · opens today at 11:00 AM", "Sunday"],   // Sun 10:00
  ["2026-12-20T07:00:00Z", "Open now · closes 5:00 PM", "Sunday"],          // Sun 12:00
  ["2026-12-20T13:00:00Z", "Closed · opens Monday at 9:00 AM", "Sunday"],   // Sun 18:00
];
for (const [iso, expected, day] of HOUR_CASES) {
  const page = await newPage({ viewport: { width: 1280, height: 900 } });
  await page.clock.install({ time: new Date(iso) });
  await page.goto(BASE, { waitUntil: "load" }); await page.waitForTimeout(600);
  await page.locator("#contact").scrollIntoViewIfNeeded();
  const text = await page.locator("#contact").innerText();
  check(`hours ${iso} -> "${expected}"`, text.includes(expected) && new RegExp(`${day} · Today`).test(text), text.match(/(Open now|Closed)[^\n]*/)?.[0] ?? "no badge");
  await page.close();
}

// ---------- 10. Contrast (computed), focus-visible, reduced motion ----------
function parseColor(s) {
  const m = s.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const parts = m[1].split(/[,\/]/).map((x) => parseFloat(x));
  return { r: parts[0], g: parts[1], b: parts[2], a: parts[3] ?? 1 };
}
function luminance({ r, g, b }) {
  const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrast(fg, bg) {
  const eff = { r: fg.a * fg.r + (1 - fg.a) * bg.r, g: fg.a * fg.g + (1 - fg.a) * bg.g, b: fg.a * fg.b + (1 - fg.a) * bg.b };
  const [l1, l2] = [luminance(eff), luminance(bg)].sort((a, b) => b - a);
  return (l1 + 0.05) / (l2 + 0.05);
}
{
  const page = await newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE, { waitUntil: "load" }); await page.waitForTimeout(600);
  await scrollAll(page);
  const pairs = await page.evaluate(() => {
    const cs = (el, pseudo) => (el ? getComputedStyle(el, pseudo) : null);
    const pick = (sel) => document.querySelector(sel);
    const out = {};
    const ph = cs(pick("#inquiry-name"), "::placeholder");
    out.placeholder = { fg: ph?.color, bg: "rgb(255, 255, 255)" };
    const searchPh = cs(pick("#search-location"), "::placeholder");
    out.searchPlaceholder = { fg: searchPh?.color, bg: "rgb(255, 255, 255)" };
    const badge = [...document.querySelectorAll("#properties article span")].find((s) => s.textContent.trim() === "Featured");
    out.featuredBadge = { fg: cs(badge)?.color, bg: cs(badge)?.backgroundColor };
    const statusBadge = [...document.querySelectorAll("#properties article span")].find((s) => /For (Sale|Rent)/.test(s.textContent));
    out.statusBadge = { fg: cs(statusBadge)?.color, bg: cs(statusBadge)?.backgroundColor };
    out.mutedOnMist = { fg: cs([...document.querySelectorAll("#categories p")].find((p) => p.textContent.includes("From a first apartment")))?.color, bg: cs(pick("#categories"))?.backgroundColor };
    const eyebrow = [...document.querySelectorAll("#properties p")].find((p) => p.textContent.trim() === "Featured Properties");
    out.brassEyebrow = { fg: cs(eyebrow)?.color, bg: "rgb(255, 255, 255)" };
    const searchLabel = pick('label[for="search-location"]');
    out.searchLabel = { fg: cs(searchLabel)?.color, bg: "rgb(255, 255, 255)" };
    const footer = pick("footer");
    const footerBg = cs(footer)?.backgroundColor;
    out.footerHeading = { fg: cs(pick("footer h3"))?.color, bg: footerBg };
    out.footerText = { fg: cs([...document.querySelectorAll("footer p")].find((p) => p.textContent.includes("fictional demonstration")))?.color, bg: footerBg };
    out.footerBottom = { fg: cs([...document.querySelectorAll("footer p")].find((p) => p.textContent.includes("demonstration website")))?.color, bg: footerBg };
    out.footerLink = { fg: cs(pick("footer nav a"))?.color, bg: footerBg };
    const cardMeta = [...document.querySelectorAll("#properties article p")].find((p) => p.textContent.includes("Islamabad") || p.textContent.includes("Rawalpindi"));
    out.cardLocation = { fg: cs(cardMeta)?.color, bg: "rgb(255, 255, 255)" };
    const price = pick("#properties article p");
    out.cardPrice = { fg: cs(price)?.color, bg: "rgb(255, 255, 255)" };
    const whyText = [...document.querySelectorAll("#why-choose-us p")].find((p) => p.textContent.length > 60);
    out.whyText = { fg: cs(whyText)?.color, bg: cs(pick("#why-choose-us"))?.backgroundColor };
    // normalise lab()/oklab() computed colours to rgba via canvas
    const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const norm = (c) => {
      if (!c) return c;
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = c;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      return `rgba(${d[0]}, ${d[1]}, ${d[2]}, ${(d[3] / 255).toFixed(3)})`;
    };
    for (const v of Object.values(out)) { v.fg = norm(v.fg); v.bg = norm(v.bg); }
    return out;
  });
  for (const [name, { fg, bg }] of Object.entries(pairs)) {
    const f = parseColor(fg ?? ""), b = parseColor(bg ?? "");
    const ratio = f && b ? contrast(f, b) : 0;
    check(`contrast ${name} >= 4.5`, ratio >= 4.5, `${ratio.toFixed(2)}:1 fg=${fg} bg=${bg}`);
  }
  // focus-visible via Tab
  await page.evaluate(() => scrollTo(0, 0));
  await page.keyboard.press("Tab"); await page.waitForTimeout(200);
  const focus = await page.evaluate(() => {
    const el = document.activeElement;
    const s = getComputedStyle(el);
    return { tag: el.tagName, label: el.getAttribute("aria-label") || el.textContent.trim().slice(0, 30), outline: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}` };
  });
  check("focus-visible outline on Tab", /solid [2-9]/.test(focus.outline), JSON.stringify(focus));
  await page.close();

  const rm = await newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  await rm.goto(BASE, { waitUntil: "load" }); await rm.waitForTimeout(500);
  const motion = await rm.evaluate(() => {
    const reveal = document.querySelector(".reveal");
    const s = reveal ? getComputedStyle(reveal) : null;
    return { scroll: getComputedStyle(document.documentElement).scrollBehavior, opacity: s?.opacity, transition: s?.transitionDuration };
  });
  check("reduced motion: auto scroll + reveals visible", motion.scroll === "auto" && motion.opacity === "1", JSON.stringify(motion));
  await rm.close();
}

// ---------- 11. Security headers ----------
{
  const res = await fetch(BASE + "/");
  const h = (n) => res.headers.get(n) ?? "";
  check("header CSP present", h("content-security-policy").includes("default-src 'self'") && h("content-security-policy").includes("frame-ancestors 'none'"), h("content-security-policy").slice(0, 80));
  check("header X-Content-Type-Options nosniff", h("x-content-type-options") === "nosniff");
  check("header X-Frame-Options DENY", h("x-frame-options") === "DENY");
  check("header Referrer-Policy", h("referrer-policy") === "strict-origin-when-cross-origin");
  check("header Permissions-Policy", h("permissions-policy").includes("camera=()"));
  check("header no X-Powered-By", h("x-powered-by") === "");
  const detailRes = await fetch(DETAIL);
  check("headers also on detail route", (detailRes.headers.get("content-security-policy") ?? "").includes("default-src"));
}

await browser.close();
const passed = results.filter(Boolean).length;
console.log(`\n${passed}/${results.length} checks passed`);
if (failures.length) { console.log("FAILURES:"); failures.forEach((f) => console.log(" - " + f)); }
process.exit(passed === results.length ? 0 : 1);
