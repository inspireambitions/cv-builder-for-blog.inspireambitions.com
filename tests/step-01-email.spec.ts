import { expect, test } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { defaultCVState } from "../lib/types";
import { availableLanguages } from "../lib/ui-languages";
import { translations } from "../lib/i18n";

for (const locale of ["en", "ar", "hi", "ur", "tl"] as const) {
  test(`step 1 preserves the download screen in ${locale}`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile-360", "Required screenshots use 360 px.");
    test.skip(!availableLanguages.includes(locale), "Incomplete locale requires the translation preview flag.");
    const state = {
      ...defaultCVState,
      step: 8,
      personal: { ...defaultCVState.personal, name: "Sample Candidate", email: "sample@example.com", title: "Room Attendant" },
      experience: [{ id: "sample", role: "Room Attendant", company: "Sample Hotel", companyDesc: "Hotel", location: "Dubai", dates: "Jan 2023 to Present", description: "Clean guest rooms and report maintenance faults.", gap: "" }],
      skills: ["Room cleaning", "Teamwork"],
    };
    await page.addInitScript(({ state, locale }) => {
      localStorage.setItem("inspireambitions-cv-state", JSON.stringify({ version: 7, savedAt: new Date().toISOString(), state }));
      localStorage.setItem("cv-locale", locale);
    }, { state, locale });
    await page.goto("/");
    await page.locator("#ui-language").selectOption(locale);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    const strings = translations[locale];
    await page.getByRole("button", { name: strings["talk.continue"], exact: true }).click();
    await page.getByRole("button", { name: strings["review.download"], exact: true }).click();
    await expect(page.getByRole("button", { name: strings["export.picture"] })).toBeEnabled();
    await expect(page.getByText(strings["export.intro"], { exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: strings["export.unlock"], exact: true })).toBeEnabled();
    await mkdir("outputs/step-01", { recursive: true });
    await page.screenshot({ path: `outputs/step-01/download-${locale}-360.png`, fullPage: true });
  });
}

for (const checked of [false,true]) test("download newsletter choice "+checked, async ({page})=>{
  const state={...defaultCVState,step:8,personal:{...defaultCVState.personal,name:"Sample Candidate",title:"Room Attendant",email:"private@example.com"}};
  await page.addInitScript(state=>localStorage.setItem("inspireambitions-cv-state",JSON.stringify({version:8,state,savedAt:new Date().toISOString()})),state);
  await page.route("**/api/ats-check", route=>route.fulfill({status:503}));
  await page.goto("/");
  await page.getByRole("button",{name:"Continue",exact:true}).click();
  await page.getByRole("button",{name:"Download my CV"}).click();
  const box=page.getByRole("checkbox",{name:/Send me The Career Desk/});
  await expect(box).not.toBeChecked();
  if(checked)await box.check();
  await page.getByLabel("Email address").fill("idempotency-tool@example.com");
  const request=page.waitForRequest("**/api/subscribe");
  const download=page.waitForEvent("download");
  await page.getByRole("button",{name:"Unlock and Download PDF"}).click();
  const payload=(await request).postDataJSON();
  expect(payload.careerDesk).toBe(checked);
  expect(payload.notice).toBe(checked?"career-desk-both-2026-12-01":undefined);
  expect(JSON.stringify(payload)).not.toContain("private@example.com");
  await download;
  await expect(page.getByText("Check your inbox to confirm your subscription.")).toHaveCount(checked?1:0);
});

test("a failed access write allows this download without remembering a saved email", async ({page})=>{
  const state={...defaultCVState,step:8,personal:{...defaultCVState.personal,name:"Sample Candidate",title:"Room Attendant",email:"private@example.com"}};
  await page.addInitScript(state=>localStorage.setItem("inspireambitions-cv-state",JSON.stringify({version:8,state,savedAt:new Date().toISOString()})),state);
  await page.route("**/api/ats-check",route=>route.fulfill({status:503}));
  await page.route("**/api/subscribe",route=>route.fulfill({json:{success:true,contactSaved:false,newsletterRequested:false,emailSent:false}}));
  await page.goto("/");
  await page.getByRole("button",{name:"Continue",exact:true}).click();
  await page.getByRole("button",{name:"Download my CV"}).click();
  await page.getByRole("checkbox",{name:/Send me The Career Desk/}).check();
  await page.getByLabel("Email address").fill("outage@example.com");
  const download=page.waitForEvent("download");
  await page.getByRole("button",{name:"Unlock and Download PDF"}).click();
  await download;
  expect(await page.evaluate(()=>localStorage.getItem("ia-cv-download-email-unlocked"))).toBeNull();
  await expect(page.getByText("Check your inbox to confirm your subscription.")).toHaveCount(0);
});
