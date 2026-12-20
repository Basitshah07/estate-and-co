import { chromium } from "playwright-core";
import { homedir } from "node:os";
import { join } from "node:path";
import { readdirSync, existsSync, writeFileSync } from "node:fs";
const BASE = process.env.BASE_URL ?? "http://localhost:3300";
const DETAIL = `${BASE}/properties/contemporary-villa-dha-phase-6`;
function chromiumPath(){const root=join(homedir(),".cache/ms-playwright");for(const d of readdirSync(root).sort().reverse())for(const r of["chrome-linux/chrome","chrome-linux64/chrome","chrome-headless-shell-linux64/chrome-headless-shell"]){const p=join(root,d,r);if(existsSync(p))return p;}}
const results=[];const check=(n,p,d="")=>{results.push(p);console.log(`${p?"PASS":"FAIL"}  ${n}${d?" — "+d:""}`);};
const browser=await chromium.launch({executablePath:chromiumPath(),args:["--no-sandbox"]});
async function scrollAll(page){await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,160));}scrollTo(0,0);});await page.waitForTimeout(1200);}

// responsive matrix: home + detail
for(const [name,url] of [["home",BASE],["detail",DETAIL]]){
  for(const w of [320,375,430,768,1024,1440]){
    const page=await browser.newPage({viewport:{width:w,height:900}});
    const errors=[];page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});page.on("pageerror",e=>errors.push(String(e)));
    await page.goto(url,{waitUntil:"load"});
    await scrollAll(page);
    const m=await page.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,h1:document.querySelectorAll("h1").length,imgs:[...document.images].map(i=>({ok:i.complete&&i.naturalWidth>0,alt:i.alt}))}));
    check(`${name} ${w}px no overflow`,m.sw<=m.iw,`scrollWidth=${m.sw} inner=${m.iw}`);
    check(`${name} ${w}px no console errors`,errors.length===0,errors.join(";").slice(0,200));
    check(`${name} ${w}px images load`,m.imgs.every(i=>i.ok),`${m.imgs.filter(i=>i.ok).length}/${m.imgs.length}`);
    check(`${name} ${w}px single H1`,m.h1===1);
    if(name==="home"&&w===1440)await page.screenshot({path:"docs/screenshots/phase-e-desktop.png",fullPage:true});
    if(name==="home"&&w===375)await page.screenshot({path:"docs/screenshots/phase-e-mobile.png",fullPage:true});
    if(name==="detail"&&w===1440)await page.screenshot({path:"docs/screenshots/phase-e-detail-desktop.png",fullPage:true});
    if(name==="detail"&&w===375)await page.screenshot({path:"docs/screenshots/phase-e-detail-mobile.png",fullPage:true});
    await page.close();
  }
}

// anchors resolve on home
{
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  await page.goto(BASE,{waitUntil:"load"});
  const missing=await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute("href")).filter(h=>h.length>1&&!document.querySelector(h)));
  check("all home anchors resolve",missing.length===0,missing.join(","));
  const ids=["home","properties","categories","about","why-choose-us","agents","testimonials","inquiry","list-property","faq","contact"];
  const present=await page.evaluate((ids)=>ids.filter(id=>document.getElementById(id)),ids);
  check("all section ids present",present.length===ids.length,present.join(","));
  await page.close();
}

// detail interactions
{
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  const errors=[];page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});page.on("pageerror",e=>errors.push(String(e)));
  await page.goto(DETAIL,{waitUntil:"load"});await page.waitForTimeout(500);
  check("detail title", (await page.locator("h1").innerText()).includes("Contemporary Villa"));
  const body=await page.locator("body").innerText();
  check("detail price crore + exact", body.includes("Rs. 22 Crore")&&body.includes("Rs. 220,000,000"));
  check("detail area kanal+sqft", body.includes("1 Kanal")&&body.includes("5,445 sq ft"));
  check("detail fictional labelling", body.toLowerCase().includes("fictional demonstration listing"));
  check("detail features present", body.includes("Private pool")&&body.includes("Home theatre"));
  check("breadcrumb present", await page.getByLabel("Breadcrumb").isVisible());
  // gallery counter + next/prev + thumbnail
  check("gallery counter 1/4", body.includes("1 / 4"));
  await page.getByRole("button",{name:"Next photo"}).first().click();await page.waitForTimeout(250);
  check("gallery next -> 2/4", (await page.locator("body").innerText()).includes("2 / 4"));
  await page.getByRole("button",{name:/Show photo 4/}).click();await page.waitForTimeout(250);
  check("thumbnail -> 4/4", (await page.locator("body").innerText()).includes("4 / 4"));
  await page.getByRole("button",{name:"Previous photo"}).first().click();await page.waitForTimeout(250);
  check("gallery prev -> 3/4", (await page.locator("body").innerText()).includes("3 / 4"));
  // lightbox
  const opener=page.getByRole("button",{name:/full screen viewer/});
  await opener.focus();await opener.click();await page.waitForTimeout(350);
  check("lightbox open", await page.getByRole("dialog",{name:/photo viewer/}).isVisible());
  check("lightbox scroll locked", await page.evaluate(()=>document.body.style.overflow==="hidden"));
  await page.keyboard.press("ArrowRight");await page.waitForTimeout(250);
  check("lightbox arrow -> 4/4", (await page.getByRole("dialog").innerText()).includes("4 / 4"));
  // focus trap: tab many times stays in dialog
  for(let i=0;i<8;i++)await page.keyboard.press("Tab");
  check("lightbox focus trapped", await page.evaluate(()=>!!document.activeElement?.closest('[role="dialog"]')));
  await page.keyboard.press("Escape");await page.waitForTimeout(300);
  check("lightbox Escape closes", (await page.getByRole("dialog").count())===0);
  check("lightbox focus returned", await page.evaluate(()=>document.activeElement?.getAttribute("aria-label")?.includes("full screen")));
  // similar + enquire preselect
  check("similar properties 3", (await page.locator("section[aria-labelledby='similar-properties'] article").count())===3);
  await page.getByRole("link",{name:"Enquire About This Property"}).click();
  await page.waitForURL(/property=contemporary-villa/);await page.waitForTimeout(800);
  check("detail enquire preselects inquiry", (await page.locator("#inquiry-property").inputValue())==="contemporary-villa-dha-phase-6");
  check("preselect card shown", (await page.locator("#inquiry").innerText()).includes("Selected property"));
  check("detail flow no console errors",errors.length===0,errors.join(";").slice(0,200));
  await page.close();
}

// home interactions: browse all, agent modal, faq, forms
{
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  const errors=[];page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});page.on("pageerror",e=>errors.push(String(e)));
  await page.goto(BASE,{waitUntil:"load"});await page.waitForTimeout(600);
  check("default featured 6", (await page.locator("#properties article").count())===6);
  await page.getByRole("button",{name:/Browse All 12 Properties/}).click();await page.waitForTimeout(400);
  check("browse all -> 12", (await page.locator("#properties article").count())===12);
  await page.getByRole("button",{name:"Show Featured Only"}).click();await page.waitForTimeout(400);
  check("back to featured 6", (await page.locator("#properties article").count())===6);
  // card enquire preselect
  await page.locator("#properties").getByRole("link",{name:/Enquire about/}).first().click();await page.waitForTimeout(900);
  check("card enquire preselects", (await page.locator("#inquiry-property").inputValue()).length>0, await page.locator("#inquiry-property").inputValue());
  // agent modal
  await page.locator("#agents").scrollIntoViewIfNeeded();
  await page.getByRole("button",{name:"View profile of Hamza Tariq"}).click();await page.waitForTimeout(400);
  const dlg=page.getByRole("dialog");
  check("agent modal open", await dlg.isVisible());
  check("agent modal bio+listings", (await dlg.innerText()).includes("luxury desk")&&(await dlg.locator("a[href^='/properties/']").count())>=2);
  await page.keyboard.press("Escape");await page.waitForTimeout(300);
  check("agent modal Escape closes", (await page.getByRole("dialog").count())===0);
  // faq keyboard
  const faqBtn=page.locator("#faq-button-1");
  await faqBtn.scrollIntoViewIfNeeded();await faqBtn.focus();
  await page.keyboard.press("Enter");await page.waitForTimeout(300);
  check("faq opens via keyboard", (await faqBtn.getAttribute("aria-expanded"))==="true"&&await page.locator("#faq-panel-1").isVisible());
  await page.keyboard.press("Space");await page.waitForTimeout(300);
  check("faq closes via keyboard", (await faqBtn.getAttribute("aria-expanded"))==="false");
  check("home interactions no console errors",errors.length===0,errors.join(";").slice(0,200));
  await page.close();
}

// inquiry form validation + success
{
  const page=await browser.newPage({viewport:{width:1280,height:900}});
  await page.goto(BASE,{waitUntil:"load"});await page.waitForTimeout(500);
  await page.locator("#inquiry").scrollIntoViewIfNeeded();
  await page.getByRole("button",{name:/Send Inquiry/}).click();await page.waitForTimeout(300);
  const errCount=await page.locator("#inquiry [role='alert']").count();
  check("inquiry empty -> errors", errCount>=5,`${errCount} alerts`);
  check("inquiry first error focused", await page.evaluate(()=>document.activeElement?.id==="inquiry-name"));
  await page.locator("#inquiry-name").fill("Test User");
  await page.locator("#inquiry-email").fill("not-an-email");
  await page.locator("#inquiry-phone").fill("12345");
  await page.locator("#inquiry-property").selectOption({index:1});
  await page.locator("#inquiry-type").selectOption("Buying");
  await page.locator("#inquiry-message").fill("I would like a viewing please.");
  await page.getByRole("button",{name:/Send Inquiry/}).click();await page.waitForTimeout(300);
  check("inquiry bad email rejected", (await page.locator("#inquiry-email-error").innerText()).includes("valid email"));
  check("inquiry bad phone rejected", (await page.locator("#inquiry-phone-error").innerText()).includes("Pakistani mobile"));
  await page.locator("#inquiry-email").fill("test@example.com");
  await page.locator("#inquiry-phone").fill("0300 1234567");
  await page.getByRole("button",{name:/Send Inquiry/}).click();await page.waitForTimeout(400);
  const success=await page.locator("#inquiry [role='status']").innerText();
  check("inquiry success demo text", success.includes("nothing has been sent"),success.slice(0,120));
  await page.getByRole("button",{name:"Send Another Inquiry"}).click();await page.waitForTimeout(300);
  check("inquiry reset", (await page.locator("#inquiry-name").inputValue())===""&&(await page.locator("#inquiry-property").inputValue())==="");
  await page.close();
}

// list-property form + image preview
{
  const page=await browser.newPage({viewport:{width:1280,height:900}});
  await page.goto(BASE,{waitUntil:"load"});await page.waitForTimeout(500);
  await page.locator("#list-property").scrollIntoViewIfNeeded();
  await page.getByRole("button",{name:/Submit Property/}).click();await page.waitForTimeout(300);
  check("list empty -> errors", (await page.locator("#list-property [role='alert']").count())>=8);
  check("list first error focused", await page.evaluate(()=>document.activeElement?.id==="list-owner"));
  // image preview: use a real project jpg + a text file rejection
  await page.locator("#list-images").setInputFiles(["public/images/hero.jpg","public/images/team.jpg"]);
  await page.waitForTimeout(500);
  check("image previews shown", (await page.locator("#list-property ul[aria-label='Selected image previews'] li").count())===2);
  writeFileSync("/tmp/not-image.txt","hello");
  await page.locator("#list-images").setInputFiles("/tmp/not-image.txt");
  await page.waitForTimeout(400);
  check("non-image rejected", (await page.locator("#list-property").innerText()).includes("is not an image file"));
  await page.getByRole("button",{name:"Remove image team.jpg"}).click();await page.waitForTimeout(300);
  check("image remove works", (await page.locator("#list-property ul[aria-label='Selected image previews'] li").count())===1);
  const fill=async(id,v)=>page.locator(id).fill(v);
  await fill("#list-owner","Test Owner");await fill("#list-phone","+92 300 1234567");
  await fill("#list-email","owner@example.com");await fill("#list-title","Corner house near park");
  await page.locator("#list-type").selectOption("House");
  await fill("#list-location","DHA Phase 6, Islamabad");await fill("#list-price","42500000");
  await fill("#list-bedrooms","4");await fill("#list-bathrooms","5");await fill("#list-area","10");
  await fill("#list-description","A bright corner house with a lawn and double-height lounge.");
  await page.getByRole("button",{name:/Submit Property/}).click();await page.waitForTimeout(400);
  const success=await page.locator("#list-property [role='status']").innerText();
  check("list success not-published text", success.includes("has not been published"),success.slice(0,140));
  await page.getByRole("button",{name:"List Another Property"}).click();await page.waitForTimeout(300);
  check("list reset clears previews", (await page.locator("#list-property ul[aria-label='Selected image previews'] li").count())===0);
  await page.close();
}

// contact form + hours mocked (Karachi)
{
  const page=await browser.newPage({viewport:{width:1280,height:900}});
  await page.clock.install({time:new Date("2026-12-21T05:00:00Z")}); // Mon 10:00 PKT
  await page.goto(BASE,{waitUntil:"load"});await page.waitForTimeout(600);
  await page.locator("#contact").scrollIntoViewIfNeeded();
  const contactText=await page.locator("#contact").innerText();
  check("hours Mon 10am open now", contactText.includes("Open now")&&contactText.includes("closes 7:00 PM"));
  check("hours today row Monday", /Monday · Today/.test(contactText));
  await page.getByRole("button",{name:/Send Message/}).click();await page.waitForTimeout(300);
  check("contact empty -> errors", (await page.locator("#contact [role='alert']").count())>=3);
  await page.locator("#contact-name").fill("Test User");
  await page.locator("#contact-email").fill("test@example.com");
  await page.locator("#contact-message").fill("Hello, I am looking for a house.");
  await page.getByRole("button",{name:/Send Message/}).click();await page.waitForTimeout(400);
  check("contact success demo text", (await page.locator("#contact div[role='status']").innerText()).includes("nothing has been sent"));
  await page.close();

  const page2=await browser.newPage({viewport:{width:1280,height:900}});
  await page2.clock.install({time:new Date("2026-12-20T13:00:00Z")}); // Sun 18:00 PKT, closed
  await page2.goto(BASE,{waitUntil:"load"});await page2.waitForTimeout(600);
  await page2.locator("#contact").scrollIntoViewIfNeeded();
  const t2=await page2.locator("#contact").innerText();
  check("hours Sun 6pm closed opens Monday", t2.includes("Closed")&&t2.includes("opens Monday at 9:00 AM"));
  check("hours today row Sunday", /Sunday · Today/.test(t2));
  await page2.close();
}

// legal pages + footer links
{
  const page=await browser.newPage({viewport:{width:1280,height:900}});
  for(const path of ["/privacy","/terms"]){
    const res=await page.goto(BASE+path,{waitUntil:"load"});
    check(`${path} 200 + h1`, res.status()===200&&(await page.locator("h1").count())===1);
  }
  await page.goto(BASE,{waitUntil:"load"});
  const ext=await page.evaluate(()=>[...document.querySelectorAll('a[target="_blank"]')].map(a=>({rel:a.rel,href:a.href})));
  check("external links noopener", ext.length>0&&ext.every(a=>a.rel.includes("noopener")),`${ext.length} external`);
  await page.close();
}

await browser.close();
const passed=results.filter(Boolean).length;
console.log(`\n${passed}/${results.length} checks passed`);
process.exit(passed===results.length?0:1);
