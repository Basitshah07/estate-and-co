import { chromium } from "playwright-core";
import { homedir } from "node:os";
import { join } from "node:path";
import { readdirSync, existsSync } from "node:fs";
const BASE = process.env.BASE_URL ?? "http://localhost:3300";
function chromiumPath(){const root=join(homedir(),".cache/ms-playwright");for(const d of readdirSync(root).sort().reverse())for(const r of["chrome-linux/chrome","chrome-linux64/chrome","chrome-headless-shell-linux64/chrome-headless-shell"]){const p=join(root,d,r);if(existsSync(p))return p;}}
const results=[];const check=(n,p,d="")=>{results.push(p);console.log(`${p?"PASS":"FAIL"}  ${n}${d?" — "+d:""}`);};
const browser=await chromium.launch({executablePath:chromiumPath(),args:["--no-sandbox"]});
for(const w of [320,375,430,768,1024,1440]){
  const page=await browser.newPage({viewport:{width:w,height:900}});
  const errors=[];page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});page.on("pageerror",e=>errors.push(String(e)));
  await page.goto(BASE,{waitUntil:"load"});
  await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,220));}scrollTo(0,0);});
  await page.waitForTimeout(2000);
  const m=await page.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,h1:document.querySelectorAll("h1").length,imgs:[...document.images].map(i=>({ok:i.complete&&i.naturalWidth>0,alt:i.alt}))}));
  check(`${w}px no overflow`,m.sw<=m.iw,`scrollWidth=${m.sw} inner=${m.iw}`);
  check(`${w}px no console errors`,errors.length===0,errors.join(";"));
  check(`${w}px images load`,m.imgs.every(i=>i.ok),`${m.imgs.filter(i=>i.ok).length}/${m.imgs.length}`);
  check(`${w}px images have alt`,m.imgs.every(i=>i.alt.trim().length>0));
  check(`${w}px single H1`,m.h1===1);
  if(w===1440)await page.screenshot({path:"docs/screenshots/phase-d-desktop.png",fullPage:true});
  if(w===375)await page.screenshot({path:"docs/screenshots/phase-d-mobile.png",fullPage:true});
  await page.close();
}
// interactions (desktop)
const page=await browser.newPage({viewport:{width:1440,height:900}});
const errors=[];page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});page.on("pageerror",e=>errors.push(String(e)));
await page.goto(BASE,{waitUntil:"load"});await page.waitForTimeout(600);
const cardCount=()=>page.locator("#properties article").count();
const countText=()=>page.locator("#properties [aria-live]").innerText();
check("default featured = 6 cards",(await cardCount())===6,await countText());
check("headline present",(await page.locator("h1").innerText()).toLowerCase().includes("call home"));
check("demo labelling visible",(await page.locator("body").innerText()).includes("fictional demonstration"));
// search: location case-insensitive
await page.getByLabel("Location").fill("bahria");
await page.waitForTimeout(300);
check("location search 'bahria' -> 2", (await cardCount())===2, await countText());
check("active chip shown", await page.getByRole("button",{name:/Remove filter Location/}).isVisible());
// rent toggle narrows to 1 (bahria rent house)
await page.locator("form[aria-label='Property search']").getByRole("button",{name:"Rent",exact:true}).click();
await page.waitForTimeout(300);
check("buy/rent toggle -> 1 rental", (await cardCount())===1, await countText());
// reset
await page.getByRole("button",{name:"Reset Filters"}).first().click();
await page.waitForTimeout(300);
check("reset -> featured 6", (await cardCount())===6, await countText());
// empty state
await page.getByLabel("Location").fill("zzzznowhere");
await page.waitForTimeout(300);
check("empty state shown", await page.getByText("No properties match your search").isVisible());
await page.locator("#properties").getByRole("button",{name:"Reset Filters"}).click();
await page.waitForTimeout(300);
check("empty-state reset -> 6", (await cardCount())===6);
// favourite toggle
const fav=page.getByRole("button",{name:/Save .* to favourites/}).first();
await fav.click();await page.waitForTimeout(200);
check("favourite toggles pressed", (await page.locator("#properties button[aria-pressed='true']").count())>=1);
// sort price low-high changes first price
await page.getByLabel("Sort").selectOption("price-asc");await page.waitForTimeout(300);
const firstPrice=await page.locator("#properties article p").first().innerText();
check("sort low-high first is cheapest featured", firstPrice.includes("275,000"), firstPrice);
await page.getByLabel("Sort").selectOption("featured");await page.waitForTimeout(200);
// category explore presets filter (Apartments -> 3)
await page.getByRole("button",{name:"Explore Apartments"}).click();
await page.waitForTimeout(900);
check("category Apartments -> 3 cards", (await cardCount())===3, await countText());
check("category scrolls to properties", (await page.evaluate(()=>scrollY))>300);
// nav Buy presets
await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(400);
await page.locator("nav[aria-label='Primary']").getByRole("button",{name:"Buy"}).click();
await page.waitForTimeout(900);
const buyCount=await cardCount();
check("nav Buy presets sale listings (9)", buyCount===9, `${buyCount} ${await countText()}`);
check("no console errors during interactions",errors.length===0,errors.join(";"));
await page.close();
// mobile menu
const mob=await browser.newPage({viewport:{width:375,height:800}});
await mob.goto(BASE,{waitUntil:"load"});
await mob.getByRole("button",{name:"Open navigation menu"}).click();
check("mobile menu opens",await mob.locator("#mobile-menu").isVisible());
await mob.keyboard.press("Escape");await mob.waitForTimeout(200);
check("Escape closes menu",!(await mob.locator("#mobile-menu").count()));
await mob.getByRole("button",{name:"Open navigation menu"}).click();
await mob.locator("#mobile-menu a[href='#properties']").click();await mob.waitForTimeout(900);
check("close on select + properties reached",!(await mob.locator("#mobile-menu").count())&&(await mob.evaluate(()=>scrollY))>200);
await mob.close();
await browser.close();
console.log(`\n${results.filter(Boolean).length}/${results.length} passed`);
process.exit(results.every(Boolean)?0:1);
